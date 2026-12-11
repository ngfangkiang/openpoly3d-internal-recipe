// Asset: purified_water_canteen | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'purified_water_canteen',
    name: 'Purified Water Canteen',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_hydration'],
    sceneTags: ['canteen', 'water', 'purified', 'survival', 'consumable', 'flask', 'pickup', 'loot', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'arctic_blue', 'desert_tan', 'tactical_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.78, min: 0.30, max: 0.95, step: 0.05 },
        hasLeatherHarness: { type: 'boolean', group: 'structure', default: true },
        hasFilterPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Field Canteen', values: { colorway: 'ranger_olive', accentColor: '', fillRatio: 0.78, hasLeatherHarness: true, hasFilterPod: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Pocket Flask', values: { colorway: 'desert_tan', accentColor: '', fillRatio: 0.40, hasLeatherHarness: false, hasFilterPod: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Expedition Reserve Canteen', values: { colorway: 'arctic_blue', accentColor: '', fillRatio: 0.95, hasLeatherHarness: true, hasFilterPod: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'UV-Purifying Night Mode', values: { colorway: 'tactical_slate', accentColor: '#00E5FF', fillRatio: 0.85, hasLeatherHarness: true, hasFilterPod: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Desert Sling Canteen', values: { colorway: 'desert_tan', accentColor: '#38BDF8', fillRatio: 0.65, hasLeatherHarness: true, hasFilterPod: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['survival_ration_tin', 'field_medkit_pouch', 'campfire_filter_kettle', 'tactical_ranger_backpack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'arctic_blue', 'desert_tan', 'tactical_slate'], 'ranger_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.30, 0.95, 0.78);
    const hasLeatherHarness = options.hasLeatherHarness !== undefined ? Boolean(options.hasLeatherHarness) : true;
    const hasFilterPod = options.hasFilterPod !== undefined ? Boolean(options.hasFilterPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, fillRatio, hasLeatherHarness, hasFilterPod, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        hostRoleTrack: 'ranger_assassin', rarity: 'rare'
    });

    const PALETTES = {
        ranger_olive: { body: '#3B6E4C', cup: '#B8C4D0', brass: '#D4A24C', leather: '#6B4226', rubber: '#333A42', water: '#18C8F0', tag: '#EBD9B7' },
        arctic_blue: { body: '#2F6FD6', cup: '#C6D2DE', brass: '#D8B25C', leather: '#523A2A', rubber: '#2E3642', water: '#2CE8FF', tag: '#EDF4FA' },
        desert_tan: { body: '#C29A63', cup: '#B4BEC8', brass: '#CFA049', leather: '#7A4624', rubber: '#3E3832', water: '#22B8E6', tag: '#F2E5C8' },
        tactical_slate: { body: '#46505C', cup: '#9FAAB6', brass: '#C49642', leather: '#3F332B', rubber: '#262B32', water: '#00E5FF', tag: '#DCE2E8' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;
    const waterHex = resolveHex(accentColor, pal.water);

    const L = strictLayout({
        S,
        rBody: 0.114 * S,
        sx: 1.24,
        sz: 0.72,
        bodyH: 0.275 * S,
        cupH: 0.104 * S,
        neckH: 0.056 * S,
        rNeck: 0.036 * S,
        capH: 0.038 * S,
        sightY: 0.168 * S,
        sightW: 0.068 * S,
        sightH: 0.102 * S,
        rPod: 0.024 * S,
        podH: 0.118 * S,
        hasLeatherHarness,
        hasFilterPod
    });

    const bodyProfile = [
        [0, 0],
        [L.rBody * 0.74, 0],
        [L.rBody * 0.88, 0.012 * S],
        [L.rBody * 0.96, 0.048 * S],
        [L.rBody * 1.00, 0.140 * S],
        [L.rBody * 0.95, 0.210 * S],
        [L.rBody * 0.78, 0.246 * S],
        [L.rBody * 0.48, 0.266 * S],
        [L.rNeck * 0.88, L.bodyH],
        [0, L.bodyH]
    ];

    const evalBodyR = (y) => {
        const yc = Math.max(0.008 * S, Math.min(L.bodyH, y));
        for (let i = 1; i < bodyProfile.length - 1; i++) {
            const [r0, y0] = bodyProfile[i];
            const [r1, y1] = bodyProfile[i + 1];
            if (yc >= y0 && yc <= y1) {
                const t = y1 > y0 ? (yc - y0) / (y1 - y0) : 0;
                return r0 + (r1 - r0) * t;
            }
        }
        return L.rBody * 0.95;
    };

    const matBody = makeMat('mat_canteen_body', 'primary_surface', {
        color: pal.body, roughness: 0.46, metalness: 0.26, hdrMetalness: 0.55,
        aoMode: 'warm', microKind: 'panel_lines'
    });
    const matCup = makeMat('mat_canteen_cup', 'metal_hardware', {
        color: pal.cup, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_canteen_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_canteen_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.76, metalness: 0.02, aoMode: 'warm', microKind: 'leather'
    });
    const matRubber = makeMat('mat_canteen_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matWater = makeMat('mat_canteen_water', 'emissive_core', {
        color: waterHex, roughness: 0.12, metalness: 0.05,
        emissive: waterHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: waterHex, dayEmissiveIntensity: 0.28,
        nightEmissive: waterHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matGlass = makeMat('mat_canteen_glass', 'glass_clear', {
        color: '#DDF6FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matTag = makeMat('mat_canteen_tag', 'wood_natural', {
        color: pal.tag, roughness: 0.82, metalness: 0.0, microKind: 'cloth'
    });

    const matDecalCap = makeCanvasDecal('mat_canteen_cap_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E293B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#38BDF8';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.20);
        ctx.bezierCurveTo(w * 0.68, h * 0.48, w * 0.68, h * 0.72, w * 0.5, h * 0.75);
        ctx.bezierCurveTo(w * 0.32, h * 0.72, w * 0.32, h * 0.48, w * 0.5, h * 0.20);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('H2O', w * 0.5, h * 0.58, w * 0.48);
    }, { size: 256, clipCircle: true, roughness: 0.32 });

    const matDecalTag = makeCanvasDecal('mat_canteen_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F5E8CC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5A3A22';
        ctx.lineWidth = w * 0.05;
        ctx.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
        ctx.fillStyle = '#0E7490';
        ctx.font = `bold ${Math.round(w * 0.22)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('PURE', w * 0.5, h * 0.38, w * 0.76);
        ctx.fillStyle = '#334155';
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.fillText('99.9%', w * 0.5, h * 0.64, w * 0.76);
        ctx.fillStyle = '#0284C7';
        ctx.fillRect(w * 0.20, h * 0.76, w * 0.60, h * 0.08);
    }, { size: 256, roughness: 0.78 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        const wHex = rHex(applied.accentColor, p.water);
        if (matByName.mat_canteen_body) matByName.mat_canteen_body.color.set(p.body);
        if (matByName.mat_canteen_cup) matByName.mat_canteen_cup.color.set(p.cup);
        if (matByName.mat_canteen_brass) matByName.mat_canteen_brass.color.set(p.brass);
        if (matByName.mat_canteen_leather) matByName.mat_canteen_leather.color.set(p.leather);
        if (matByName.mat_canteen_rubber) matByName.mat_canteen_rubber.color.set(p.rubber);
        if (matByName.mat_canteen_tag) matByName.mat_canteen_tag.color.set(p.tag);
        if (matByName.mat_canteen_water) {
            matByName.mat_canteen_water.color.set(wHex);
            setDayEmissive(matByName.mat_canteen_water, wHex, 0.28);
            setNightEmissive(matByName.mat_canteen_water, wHex, 1.35);
        }
    });

    // Primary Canteen Body
    const bodyGeo = bakeConvexEdgeHighlight(makeLatheProfile(bodyProfile, 22, [L.sx, 1.0, L.sz]));
    const bodyMesh = markNamedPart(makeMesh('canteen_body', bodyGeo, matBody));
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    // Nested Stainless Drinking Cup (lower 38% of canteen)
    const cupPad = 0.007 * S;
    const cupProfile = [
        [0, -0.004 * S],
        [L.rBody * 0.76 + cupPad, -0.004 * S],
        [L.rBody * 0.90 + cupPad, 0.012 * S],
        [L.rBody * 0.97 + cupPad, 0.048 * S],
        [L.rBody * 1.00 + cupPad, L.cupH - 0.008 * S],
        [L.rBody * 1.02 + cupPad, L.cupH],
        [L.rBody * 0.96, L.cupH],
        [L.rBody * 0.94, L.cupH - 0.010 * S],
        [0, 0.006 * S]
    ];
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile(cupProfile, 22, [L.sx, 1.0, L.sz]));
    animGroup.add(markNamedPart(makeMesh('canteen_nested_cup', cupGeo, matCup)));
    cupGeo.dispose();

    // Cup Rolled Rim Accent
    const rimR = L.rBody * 1.02 + cupPad;
    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rimR - 0.006 * S, L.cupH - 0.007 * S],
        [rimR + 0.005 * S, L.cupH - 0.004 * S],
        [rimR + 0.005 * S, L.cupH + 0.005 * S],
        [rimR - 0.006 * S, L.cupH + 0.005 * S]
    ], 22, [L.sx, 1.0, L.sz]));
    animGroup.add(makeMesh('canteen_cup_lip', rimGeo, matBrass));
    rimGeo.dispose();

    // Rear Cup Hinge Bracket & Folding Butterfly Wire Handles (Back-3/4 Polish)
    const backCupZ = -(evalBodyR(L.cupH * 0.52) + cupPad) * L.sz;
    const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.056 * S, 0.016 * S, 0.004 * S, 2, 2.3));
    const hingeMesh = makeMesh('canteen_cup_hinge', hingeGeo, matBrass);
    hingeMesh.position.set(0, L.cupH * 0.52, backCupZ - 0.004 * S);
    animGroup.add(hingeMesh);
    hingeGeo.dispose();

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const wPts = [
            [sgn * 0.014 * S, L.cupH * 0.72, backCupZ - 0.006 * S],
            [sgn * 0.068 * S, L.cupH * 0.74, backCupZ - 0.002 * S],
            [sgn * 0.098 * S, L.cupH * 0.54, backCupZ + 0.016 * S],
            [sgn * 0.072 * S, L.cupH * 0.30, backCupZ - 0.002 * S],
            [sgn * 0.014 * S, L.cupH * 0.32, backCupZ - 0.006 * S]
        ];
        const wireGeo = makeTaperedTube(wPts, 0.0045 * S, 12, 6, { profile: 'round' });
        animGroup.add(makeMesh(`canteen_cup_handle_${side}`, wireGeo, matCup));
        wireGeo.dispose();
    }

    // Back Structural Stiffening Ribs & Rear Belt Clip
    for (const [idx, ry] of [[1, 0.155 * S], [2, 0.195 * S]]) {
        const bz = -evalBodyR(ry) * L.sz;
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.110 * S, 0.012 * S, 0.014 * S, 0.004 * S, 2, 2.3));
        const rib = makeMesh(`canteen_back_rib_${idx}`, ribGeo, matCup);
        rib.position.set(0, ry, bz - 0.003 * S);
        animGroup.add(rib);
        ribGeo.dispose();
    }

    const clipZ = -evalBodyR(0.175 * S) * L.sz;
    const clipPts = [
        [0, 0.215 * S, clipZ + 0.004 * S],
        [0, 0.218 * S, clipZ - 0.018 * S],
        [0, 0.145 * S, clipZ - 0.022 * S],
        [0, 0.128 * S, clipZ - 0.012 * S]
    ];
    const clipGeo = makeTaperedTube(clipPts, 0.010 * S, 10, 6, { profile: 'strap', aspect: 0.42 });
    animGroup.add(makeMesh('canteen_belt_clip', clipGeo, matRubber));
    clipGeo.dispose();

    // Front Sight-Glass Purity Window (+Z)
    const sightSurfZ = evalBodyR(L.sightY) * L.sz;
    const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.sightW, L.sightH, 0.024 * S, 0.010 * S, 0.013 * S, 0.0035 * S, { face: '+z' }
    ));
    const bezelMesh = markNamedPart(makeMesh('canteen_sight_bezel', bezelGeo, matCup));
    bezelMesh.position.set(0, L.sightY, sightSurfZ - 0.002 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const sightInnerW = L.sightW - 0.022 * S;
    const sightInnerH = L.sightH - 0.022 * S;
    const sightBackGeo = makeRoundedBox(sightInnerW, sightInnerH, 0.004 * S, 0.002 * S, 1, 2.2);
    const sightBack = makeMesh('canteen_sight_back', sightBackGeo, matRubber);
    sightBack.position.set(0, L.sightY, sightSurfZ - 0.001 * S);
    animGroup.add(sightBack);
    sightBackGeo.dispose();

    const waterColH = Math.max(0.018 * S, sightInnerH * fillRatio);
    const waterBotY = L.sightY - sightInnerH * 0.5;
    const waterGeo = makeRoundedBox(sightInnerW - 0.004 * S, waterColH, 0.005 * S, 0.002 * S, 1, 2.2);
    const waterMesh = markNamedPart(makeMesh('canteen_sight_water', waterGeo, matWater, false));
    waterMesh.position.set(0, waterBotY + waterColH * 0.5, sightSurfZ + 0.0025 * S);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    const menGeo = makeRoundedBox(sightInnerW - 0.003 * S, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.2);
    const menMesh = makeMesh('canteen_sight_meniscus', menGeo, matWater, false);
    menMesh.position.set(0, waterBotY + waterColH, sightSurfZ + 0.003 * S);
    animGroup.add(menMesh);
    menGeo.dispose();

    const bubGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
    for (const [bi, bx, byFrac, bs] of [[1, -0.011, 0.30, 1.0], [2, 0.009, 0.56, 0.85], [3, -0.003, 0.78, 0.70]]) {
        const bub = makeMesh(`canteen_sight_bubble_${bi}`, bubGeo, matWater, false);
        bub.position.set(bx * S, waterBotY + waterColH * byFrac, sightSurfZ + 0.0042 * S);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubGeo.dispose();

    const glassPaneGeo = makeRoundedBox(sightInnerW + 0.002 * S, sightInnerH + 0.002 * S, 0.003 * S, 0.0015 * S, 1, 2.2);
    const glassPane = markNamedPart(makeMesh('canteen_sight_glass', glassPaneGeo, matGlass, false));
    glassPane.position.set(0, L.sightY, sightSurfZ + 0.0075 * S);
    animGroup.add(glassPane);
    glassPaneGeo.dispose();

    // Neck Manifold, UV-C Purification Core & Knurled Screw Cap
    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bodyH - 0.010 * S],
        [L.rNeck * 1.24, L.bodyH - 0.006 * S],
        [L.rNeck * 1.28, L.bodyH + 0.014 * S],
        [L.rNeck * 1.04, L.bodyH + 0.022 * S],
        [L.rNeck * 1.02, L.bodyH + L.neckH],
        [0, L.bodyH + L.neckH]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('canteen_neck_collar', neckCollarGeo, matCup)));
    neckCollarGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.bodyH + 0.020 * S, 0], {
        role: 'energy_core', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });
    const uvRingGeo = makeLatheProfile([
        [L.rNeck * 1.02, -0.005 * S],
        [L.rNeck * 1.22, -0.003 * S],
        [L.rNeck * 1.22, 0.006 * S],
        [L.rNeck * 1.02, 0.008 * S]
    ], 18);
    corePivot.add(markNamedPart(makeMesh('canteen_uv_ring', uvRingGeo, matWater, false)));
    uvRingGeo.dispose();

    const capBaseY = L.bodyH + L.neckH - 0.008 * S;
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, capBaseY],
        [L.rNeck * 1.28, capBaseY],
        [L.rNeck * 1.32, capBaseY + 0.008 * S],
        [L.rNeck * 1.32, capBaseY + L.capH - 0.008 * S],
        [L.rNeck * 1.18, capBaseY + L.capH],
        [0, capBaseY + L.capH]
    ], 18));
    const capMesh = markNamedPart(makeMesh('canteen_screw_cap', capGeo, matRubber));
    animGroup.add(capMesh);
    capGeo.dispose();

    const capTopY = capBaseY + L.capH;
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, capTopY - 0.002 * S],
        [L.rNeck * 0.96, capTopY - 0.002 * S],
        [L.rNeck * 0.92, capTopY + 0.006 * S],
        [0, capTopY + 0.006 * S]
    ], 16));
    const medMesh = makeMesh('canteen_cap_medallion', medGeo, matBrass);
    animGroup.add(medMesh);
    medGeo.dispose();

    mountSurfaceDecal('canteen_cap_decal', medMesh, matDecalCap, [L.rNeck * 1.62, L.rNeck * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0035, parent: animGroup
    });

    // Twin Shoulder Lugs & Cap Retention Tether
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.020 * S, 0.022 * S, 0.005 * S, 2, 2.3));
        const lug = makeMesh(`canteen_shoulder_lug_${side}`, lugGeo, matBrass);
        lug.position.set(sgn * (L.rBody * 0.72 * L.sx), 0.236 * S, 0);
        animGroup.add(lug);
        lugGeo.dispose();
    }

    const swivelGeo = makeLatheProfile([
        [L.rNeck * 1.24, capBaseY + L.capH * 0.36],
        [L.rNeck * 1.44, capBaseY + L.capH * 0.38],
        [L.rNeck * 1.44, capBaseY + L.capH * 0.62],
        [L.rNeck * 1.24, capBaseY + L.capH * 0.64]
    ], 14);
    animGroup.add(makeMesh('canteen_cap_swivel', swivelGeo, matBrass));
    swivelGeo.dispose();

    const tetherPts = [
        [-L.rNeck * 1.38, capBaseY + L.capH * 0.50, 0],
        [-L.rNeck * 2.05, capBaseY + L.capH * 0.20, 0.008 * S],
        [-L.rNeck * 2.25, L.bodyH + 0.005 * S, 0.006 * S],
        [-L.rBody * 0.72 * L.sx, 0.240 * S, 0]
    ];
    const tetherGeo = makeTaperedTube(tetherPts, 0.0045 * S, 12, 6, { profile: 'round' });
    animGroup.add(makeMesh('canteen_cap_tether', tetherGeo, matRubber));
    tetherGeo.dispose();

    // Optional Structure 1: Leather Carrier Harness, Brass Buckle & Hanging Purity Tag
    if (hasLeatherHarness) {
        const beltY = L.cupH + 0.018 * S;
        const beltPts = [];
        for (let i = 0; i <= 24; i++) {
            const ang = (i / 24) * Math.PI * 2;
            const r = evalBodyR(beltY) + 0.008 * S;
            beltPts.push([Math.cos(ang) * r * L.sx, beltY, Math.sin(ang) * r * L.sz]);
        }
        const beltGeo = makeTaperedTube(beltPts, 0.011 * S, 28, 8, { profile: 'strap', aspect: 0.45, closed: true });
        animGroup.add(markNamedPart(makeMesh('canteen_harness_belt', beltGeo, matLeather)));
        beltGeo.dispose();

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const strapPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = beltY + (k / 8) * (0.236 * S - beltY);
                const r = evalBodyR(y) + 0.009 * S;
                strapPts.push([sgn * r * L.sx, y, 0]);
            }
            const strapGeo = makeTaperedTube(strapPts, 0.009 * S, 12, 6, { profile: 'strap', aspect: 0.42 });
            animGroup.add(makeMesh(`canteen_harness_strap_${side}`, strapGeo, matLeather));
            strapGeo.dispose();

            const ringGeo = new THREE.TorusGeometry(0.014 * S, 0.0038 * S, 8, 14);
            const ring = makeMesh(`canteen_dring_${side}`, ringGeo, matBrass);
            ring.position.set(sgn * (L.rBody * 0.72 * L.sx + 0.014 * S), 0.244 * S, 0);
            ring.rotation.y = Math.PI * 0.5;
            animGroup.add(ring);
            ringGeo.dispose();
        }

        const buckleZ = (evalBodyR(beltY) + 0.012 * S) * L.sz;
        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.012 * S, 0.004 * S, 2, 2.3));
        const buckle = makeMesh('canteen_harness_buckle', buckleGeo, matBrass);
        buckle.position.set(0, beltY, buckleZ);
        animGroup.add(buckle);
        buckleGeo.dispose();

        const loopPts = [
            [L.rBody * 0.72 * L.sx + 0.014 * S, 0.254 * S, 0],
            [L.rBody * 0.55 * L.sx, 0.355 * S, -0.026 * S],
            [0, 0.388 * S, -0.038 * S],
            [-L.rBody * 0.55 * L.sx, 0.355 * S, -0.026 * S],
            [-L.rBody * 0.72 * L.sx - 0.014 * S, 0.254 * S, 0]
        ];
        const loopGeo = makeTaperedTube(loopPts, 0.0065 * S, 18, 6, { profile: 'strap', aspect: 0.50 });
        animGroup.add(markNamedPart(makeMesh('canteen_carry_loop', loopGeo, matLeather)));
        loopGeo.dispose();

        const tagX = -0.072 * S;
        const tagY = 0.188 * S;
        const tagZ = (evalBodyR(tagY) + 0.014 * S) * L.sz;
        const tagGeo = makeRoundedBox(0.044 * S, 0.056 * S, 0.007 * S, 0.003 * S, 1, 2.2);
        const tagMesh = markNamedPart(makeMesh('canteen_filter_tag', tagGeo, matTag));
        tagMesh.position.set(tagX, tagY, tagZ);
        tagMesh.rotation.set(0.06, -0.42, 0.08);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('canteen_tag_decal', tagMesh, matDecalTag, [0.038 * S, 0.048 * S], {
            face: '+z', surfaceOffset: 0.0035, parent: animGroup
        });
    }

    // Optional Structure 2: Asymmetric Side-Mounted Carbon/UV Filter Cartridge (+X Flank)
    if (hasFilterPod) {
        const podY = 0.182 * S;
        const podX = (evalBodyR(podY) + 0.012 * S) * L.sx + L.rPod;
        const podGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -L.podH * 0.5],
            [L.rPod * 0.86, -L.podH * 0.5],
            [L.rPod, -L.podH * 0.38],
            [L.rPod, L.podH * 0.38],
            [L.rPod * 0.82, L.podH * 0.5],
            [0, L.podH * 0.5]
        ], 14));
        const podMesh = markNamedPart(makeMesh('canteen_filter_pod', podGeo, matCup));
        podMesh.position.set(podX, podY, 0.004 * S);
        animGroup.add(podMesh);
        podGeo.dispose();

        const podCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.podH * 0.48],
            [L.rPod * 0.96, L.podH * 0.48],
            [L.rPod * 0.96, L.podH * 0.62],
            [0, L.podH * 0.62]
        ], 14));
        const podCap = makeMesh('canteen_filter_cap', podCapGeo, matRubber);
        podCap.position.set(podX, podY, 0.004 * S);
        animGroup.add(podCap);
        podCapGeo.dispose();

        for (const [ci, cyOff] of [[1, -0.028 * S], [2, 0.028 * S]]) {
            const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.034 * S, 0.004 * S, 2, 2.3));
            const clampMesh = makeMesh(`canteen_filter_clamp_${ci}`, clampGeo, matBrass);
            clampMesh.position.set(podX - L.rPod * 0.72, podY + cyOff, 0.004 * S);
            animGroup.add(clampMesh);
            clampGeo.dispose();
        }

        const hosePts = [
            [podX, podY + L.podH * 0.58, 0.004 * S],
            [podX - 0.018 * S, L.bodyH + 0.030 * S, 0.010 * S],
            [L.rNeck * 1.65, L.bodyH + 0.034 * S, 0.008 * S],
            [L.rNeck * 0.95, L.bodyH + 0.016 * S, 0.004 * S]
        ];
        const hoseGeo = makeTaperedTube(hosePts, 0.0065 * S, 14, 8, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('canteen_filter_hose', hoseGeo, matRubber)));
        hoseGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, (L.bodyH + L.neckH) * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_canteen_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
// Asset: sake_bottle | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Style: vinyl_chibi

export const meta = {
    id: 'sake_bottle',
    name: 'Artisan Sake Bottle',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_drink'],
    sceneTags: ['sake', 'bottle', 'tokkuri', 'drink', 'food', 'japanese', 'ceramic', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        glazeStyle: { type: 'select', group: 'style', default: 'celadon', options: ['celadon', 'indigo_porcelain', 'vermilion_lacquer', 'charcoal_stoneware'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.38, min: 0.30, max: 0.48, step: 0.02 },
        hasServingSet: { type: 'boolean', group: 'structure', default: true },
        hasMizuhikiCord: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Celadon Tokkuri Set', values: { glazeStyle: 'celadon', accentColor: '', bodyHeight: 0.38, hasServingSet: true, hasMizuhikiCord: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Solo Indigo Flask', values: { glazeStyle: 'indigo_porcelain', accentColor: '', bodyHeight: 0.30, hasServingSet: false, hasMizuhikiCord: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Vermilion Set', values: { glazeStyle: 'vermilion_lacquer', accentColor: '', bodyHeight: 0.48, hasServingSet: true, hasMizuhikiCord: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Izakaya Night Pour', values: { glazeStyle: 'charcoal_stoneware', accentColor: '#FF9E2C', bodyHeight: 0.40, hasServingSet: true, hasMizuhikiCord: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Festival Ribbon Bottle', values: { glazeStyle: 'vermilion_lacquer', accentColor: '#D4A24C', bodyHeight: 0.42, hasServingSet: false, hasMizuhikiCord: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['ramen_bowl', 'sushi_platter', 'matcha_tea_set', 'bento_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
        makeRecessedPanel, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const glazeStyle = pick(options.glazeStyle, ['celadon', 'indigo_porcelain', 'vermilion_lacquer', 'charcoal_stoneware'], 'celadon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeight = clamp(options.bodyHeight, 0.30, 0.48, 0.38);
    const hasServingSet = options.hasServingSet !== undefined ? Boolean(options.hasServingSet) : true;
    const hasMizuhikiCord = options.hasMizuhikiCord !== undefined ? Boolean(options.hasMizuhikiCord) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ glazeStyle, accentColor, bodyHeight, hasServingSet, hasMizuhikiCord, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        celadon: { glaze: '#8CB8A2', trim: '#EEF3EA', cord: '#C93B4B', wood: '#C89E68', brass: '#D4A24C', glow: '#FF9E2C' },
        indigo_porcelain: { glaze: '#2B4C7E', trim: '#F4F1E8', cord: '#C93B4B', wood: '#B98D58', brass: '#D8B25C', glow: '#FFAE42' },
        vermilion_lacquer: { glaze: '#B8322E', trim: '#2A2524', cord: '#E5B94E', wood: '#6E4726', brass: '#E2B44F', glow: '#FFB84D' },
        charcoal_stoneware: { glaze: '#3B3F46', trim: '#C8B89E', cord: '#D9483B', wood: '#8B5E34', brass: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[glazeStyle] || PALETTES.celadon;
    const goldHex = resolveHex(accentColor, pal.brass);
    const glowHex = resolveHex(accentColor, pal.glow);

    const bottleH = bodyHeight * S;
    const L = strictLayout({
        S,
        bottleH,
        rFoot: 0.064 * S,
        rBelly: 0.100 * S,
        rShoulder: 0.072 * S,
        rNeck: 0.030 * S,
        rLip: 0.041 * S,
        footH: 0.018 * S,
        bellyY: bottleH * 0.36,
        shoulderY: bottleH * 0.64,
        neckBotY: bottleH * 0.74,
        neckTopY: bottleH * 0.93,
        corkH: 0.044 * S,
        trayW: 0.372 * S,
        trayD: 0.256 * S,
        trayH: 0.030 * S,
        trayBorder: 0.016 * S,
        trayRecess: 0.012 * S,
        trayFootH: 0.010 * S,
        trayFloorY: 0.028 * S,
        bottleX: hasServingSet ? -0.052 * S : 0,
        bottleZ: hasServingSet ? -0.008 * S : 0,
        bottleY: hasServingSet ? 0.026 * S : 0,
        cupX: 0.096 * S,
        cupZ: 0.032 * S,
        rCupFoot: 0.024 * S,
        rCupTop: 0.044 * S,
        cupH: 0.056 * S
    });

    const matGlaze = makeMat('mat_sake_glaze', 'primary_surface', {
        color: pal.glaze, roughness: 0.24, metalness: 0.06,
        clearcoat: 0.55, clearcoatRoughness: 0.14, aoMode: 'warm'
    });
    const matTrim = makeMat('mat_sake_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.05,
        clearcoat: 0.35, clearcoatRoughness: 0.22, aoMode: 'warm'
    });
    const matClay = makeMat('mat_sake_clay', 'stone_mineral', {
        color: '#8D7B68', roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matWood = makeMat('mat_sake_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matStopperWood = makeMat('mat_sake_stopper_wood', 'wood_natural', {
        color: '#5A3A22', roughness: 0.64, metalness: 0.04, microKind: 'wood', aoMode: 'warm'
    });
    const matCork = makeMat('mat_sake_cork', 'wood_natural', {
        color: '#A97C50', roughness: 0.84, metalness: 0.0, microKind: 'cork'
    });
    const matCord = makeMat('mat_sake_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_sake_brass', 'metal_hardware', {
        color: goldHex, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGoldGlow = makeMat('mat_sake_gold_glow', 'emissive_core', {
        color: goldHex, roughness: 0.18, metalness: 0.54, hdrMetalness: 0.88,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matLiquid = makeMat('mat_sake_liquid', 'organic_skin', {
        color: '#F5E4B8', roughness: 0.10, metalness: 0.04,
        clearcoat: 0.85, clearcoatRoughness: 0.08, aoMode: 'warm'
    });

    const matFrontLabel = makeCanvasDecal('mat_sake_label_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7F0DF';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3B2F2F';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 4;
        ctx.strokeRect(30, 30, w - 60, h - 60);

        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.22, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#F7F0DF';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('酒', w * 0.5, h * 0.225, 56);

        ctx.fillStyle = '#221E1D';
        ctx.font = 'bold 64px Georgia, serif';
        ctx.fillText('JUNMAI', w * 0.5, h * 0.54, w - 92);
        ctx.font = 'bold 34px Georgia, serif';
        ctx.fillStyle = '#6E4726';
        ctx.fillText('CRAFT SAKE', w * 0.5, h * 0.72, w - 92);

        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(w * 0.72, h * 0.79, 54, 54);
        ctx.strokeStyle = '#F7F0DF';
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.72 + 7, h * 0.79 + 7, 40, 40);
    }, { width: 512, height: 512, roughness: 0.80, metalness: 0.0, alphaTest: 0.2 });

    const matBackStamp = makeCanvasDecal('mat_sake_back_stamp', (ctx, w, h) => {
        ctx.fillStyle = '#B8322E';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F7F0DF';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F7F0DF';
        ctx.font = 'bold 64px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('極', w * 0.5, h * 0.51, w * 0.55);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.68, metalness: 0.0, alphaTest: 0.25 });

    const matTagDecal = makeCanvasDecal('mat_sake_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F4E8CF';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#B8322E';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#2A2220';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('銘', w * 0.5, h * 0.36, w - 48);
        ctx.fillText('酒', w * 0.5, h * 0.68, w - 48);
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.0, alphaTest: 0.2 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.glazeStyle] || PALETTES.celadon;
        const gCol = rHex(applied.accentColor, p.brass);
        const eCol = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sake_glaze) matByName.mat_sake_glaze.color.set(p.glaze);
        if (matByName.mat_sake_trim) matByName.mat_sake_trim.color.set(p.trim);
        if (matByName.mat_sake_cord) matByName.mat_sake_cord.color.set(p.cord);
        if (matByName.mat_sake_wood) matByName.mat_sake_wood.color.set(p.wood);
        if (matByName.mat_sake_brass) matByName.mat_sake_brass.color.set(gCol);
        if (matByName.mat_sake_gold_glow) {
            matByName.mat_sake_gold_glow.color.set(gCol);
            setDayEmissive(matByName.mat_sake_gold_glow, '#000000', 0.0);
            setNightEmissive(matByName.mat_sake_gold_glow, eCol, 1.15);
        }
    });

    const bodyProfile = [
        [L.rFoot * 0.96, L.footH * 0.85],
        [L.rBelly * 0.84, L.bottleH * 0.14],
        [L.rBelly, L.bellyY],
        [L.rBelly * 0.96, L.bottleH * 0.50],
        [L.rShoulder, L.shoulderY],
        [L.rNeck * 1.18, L.neckBotY],
        [L.rNeck, L.bottleH * 0.83],
        [L.rNeck * 1.06, L.neckTopY],
        [L.rLip, L.bottleH]
    ];

    const evalOuterR = (y) => {
        if (y <= bodyProfile[0][1]) return bodyProfile[0][0];
        const last = bodyProfile[bodyProfile.length - 1];
        if (y >= last[1]) return last[0];
        for (let i = 0; i < bodyProfile.length - 1; i++) {
            const [r0, y0] = bodyProfile[i];
            const [r1, y1] = bodyProfile[i + 1];
            if (y >= y0 && y <= y1) {
                const t = (y - y0) / Math.max(1e-5, y1 - y0);
                return r0 + (r1 - r0) * t;
            }
        }
        return L.rBelly;
    };

    const bottleGroup = makeGroup('sake_bottle_group');
    bottleGroup.position.set(L.bottleX, L.bottleY, L.bottleZ);
    animGroup.add(bottleGroup);

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rFoot * 0.94, 0],
        [L.rFoot, L.footH * 0.45],
        [L.rFoot * 0.98, L.footH],
        [0, L.footH]
    ], 20));
    bottleGroup.add(markNamedPart(makeMesh('sake_foot_clay', footGeo, matClay)));
    footGeo.dispose();

    const bodyPairs = [
        [0, L.footH * 0.85],
        ...bodyProfile,
        [L.rLip * 0.72, L.bottleH],
        [L.rNeck * 0.72, L.neckTopY],
        [0, L.neckTopY]
    ];
    const bodyGeo = makeLatheProfile(bodyPairs, 24);
    const bodyMesh = markNamedPart(makeMesh('sake_bottle_body', bodyGeo, matGlaze));
    bottleGroup.add(bodyMesh);
    bodyGeo.dispose();

    const bellyBandY0 = L.bottleH * 0.16;
    const bellyBandY1 = L.bottleH * 0.22;
    const bellyBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [evalOuterR(bellyBandY0) - 0.004 * S, bellyBandY0],
        [evalOuterR(bellyBandY0) + 0.0045 * S, bellyBandY0 + 0.004 * S],
        [evalOuterR(bellyBandY1) + 0.0045 * S, bellyBandY1 - 0.004 * S],
        [evalOuterR(bellyBandY1) - 0.004 * S, bellyBandY1]
    ], 22));
    bottleGroup.add(makeMesh('sake_belly_girdle_band', bellyBandGeo, matTrim));
    bellyBandGeo.dispose();

    const shY0 = L.bottleH * 0.62;
    const shY1 = L.bottleH * 0.71;
    const shoulderBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [evalOuterR(shY0) - 0.004 * S, shY0],
        [evalOuterR(shY0) + 0.005 * S, shY0 + 0.005 * S],
        [evalOuterR(shY1) + 0.005 * S, shY1 - 0.005 * S],
        [evalOuterR(shY1) - 0.004 * S, shY1]
    ], 22));
    bottleGroup.add(markNamedPart(makeMesh('sake_shoulder_glaze_band', shoulderBandGeo, matTrim)));
    shoulderBandGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    const studY = (shY0 + shY1) * 0.5;
    const studR = evalOuterR(studY) + 0.0055 * S;
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`sake_shoulder_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(ang) * studR, studY, Math.sin(ang) * studR);
        bottleGroup.add(stud);
    }
    studGeo.dispose();

    const neckLowY = L.bottleH * 0.775;
    const neckLowGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [evalOuterR(neckLowY) - 0.003 * S, neckLowY - 0.007 * S],
        [evalOuterR(neckLowY) + 0.006 * S, neckLowY - 0.004 * S],
        [evalOuterR(neckLowY) + 0.006 * S, neckLowY + 0.004 * S],
        [evalOuterR(neckLowY) - 0.003 * S, neckLowY + 0.007 * S]
    ], 18));
    bottleGroup.add(makeMesh('sake_neck_ring_lower', neckLowGeo, matTrim));
    neckLowGeo.dispose();

    const neckHighY = L.bottleH * 0.90;
    const neckHighGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [evalOuterR(neckHighY) - 0.003 * S, neckHighY - 0.006 * S],
        [evalOuterR(neckHighY) + 0.0055 * S, neckHighY - 0.003 * S],
        [evalOuterR(neckHighY) + 0.0055 * S, neckHighY + 0.003 * S],
        [evalOuterR(neckHighY) - 0.003 * S, neckHighY + 0.006 * S]
    ], 18));
    bottleGroup.add(makeMesh('sake_neck_ring_upper', neckHighGeo, matBrass));
    neckHighGeo.dispose();

    const lipRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rLip * 0.70, L.bottleH - 0.004 * S],
        [L.rLip + 0.004 * S, L.bottleH - 0.003 * S],
        [L.rLip + 0.004 * S, L.bottleH + 0.0045 * S],
        [L.rLip * 0.70, L.bottleH + 0.0045 * S]
    ], 20));
    bottleGroup.add(markNamedPart(makeMesh('sake_lip_gold_rim', lipRimGeo, matGoldGlow)));
    lipRimGeo.dispose();

    const corkBotY = L.neckTopY - 0.004 * S;
    const corkTopY = L.bottleH + L.corkH * 0.58;
    const corkGeo = makeLatheProfile([
        [0, corkBotY],
        [L.rNeck * 0.68, corkBotY],
        [L.rLip * 0.76, corkTopY],
        [0, corkTopY]
    ], 14);
    bottleGroup.add(markNamedPart(makeMesh('sake_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, corkTopY - 0.004 * S],
        [L.rLip * 0.86, corkTopY - 0.004 * S],
        [L.rLip * 0.86, corkTopY + 0.006 * S],
        [0, corkTopY + 0.006 * S]
    ], 16));
    bottleGroup.add(makeMesh('sake_stopper_collar', collarGeo, matBrass));
    collarGeo.dispose();

    const capBotY = corkTopY + 0.004 * S;
    const capTopY = capBotY + 0.028 * S;
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, capBotY],
        [L.rLip * 0.94, capBotY],
        [L.rLip * 1.04, capBotY + 0.012 * S],
        [L.rLip * 0.82, capTopY],
        [0, capTopY + 0.004 * S]
    ], 18));
    bottleGroup.add(markNamedPart(makeMesh('sake_stopper_cap', capGeo, matStopperWood)));
    capGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, capTopY],
        [0.012 * S, capTopY],
        [0.014 * S, capTopY + 0.010 * S],
        [0.008 * S, capTopY + 0.018 * S],
        [0, capTopY + 0.020 * S]
    ], 12));
    bottleGroup.add(makeMesh('sake_stopper_finial', finialGeo, matBrass));
    finialGeo.dispose();

    mountSurfaceDecal('sake_front_label_decal', bodyMesh, matFrontLabel, [0.105 * S, 0.125 * S], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.0045 * S,
        offsetUV: [0, -0.022 * S],
        conformToSurface: 'auto',
        parent: bottleGroup
    });

    mountSurfaceDecal('sake_back_stamp_decal', bodyMesh, matBackStamp, [0.056 * S, 0.056 * S], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        offsetUV: [0, -0.025 * S],
        conformToSurface: 'auto',
        parent: bottleGroup
    });

    if (hasMizuhikiCord) {
        const cordY = L.bottleH * 0.835;
        const rCord = evalOuterR(cordY) + 0.006 * S;
        const wrapPts = [];
        for (let i = 0; i <= 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            wrapPts.push([Math.cos(a) * rCord, cordY + Math.sin(a * 2) * 0.002 * S, Math.sin(a) * rCord]);
        }
        const wrapGeo = makeTaperedTube(wrapPts, 0.0065 * S, 20, 8, { closed: true });
        bottleGroup.add(markNamedPart(makeMesh('sake_cord_wrap', wrapGeo, matCord)));
        wrapGeo.dispose();

        const knotAng = 0.42;
        const kx = Math.sin(knotAng) * (rCord + 0.005 * S);
        const kz = Math.cos(knotAng) * (rCord + 0.005 * S);
        const knotCenter = makeMesh('sake_cord_knot_center', makeRoundedBox(0.018 * S, 0.016 * S, 0.014 * S, 0.005 * S, 2, 2.3), matBrass);
        knotCenter.position.set(kx, cordY, kz);
        knotCenter.rotation.y = knotAng;
        bottleGroup.add(knotCenter);

        for (const [sideIdx, dir] of [[-1, 'l'], [1, 'r']]) {
            const loopPts = [
                [kx, cordY, kz],
                [kx + Math.cos(knotAng) * sideIdx * 0.024 * S + Math.sin(knotAng) * 0.008 * S, cordY + 0.015 * S, kz - Math.sin(knotAng) * sideIdx * 0.024 * S + Math.cos(knotAng) * 0.008 * S],
                [kx + Math.cos(knotAng) * sideIdx * 0.032 * S + Math.sin(knotAng) * 0.006 * S, cordY - 0.004 * S, kz - Math.sin(knotAng) * sideIdx * 0.032 * S + Math.cos(knotAng) * 0.006 * S],
                [kx, cordY - 0.004 * S, kz]
            ];
            const loopGeo = makeTaperedTube(loopPts, 0.0055 * S, 12, 6);
            bottleGroup.add(makeMesh(`sake_cord_bow_${dir}`, loopGeo, matCord));
            loopGeo.dispose();
        }

        for (const [ti, angOff, dropFrac] of [[1, -0.10, 0.56], [2, 0.14, 0.48]]) {
            const a = knotAng + angOff;
            const sA = Math.sin(a), cA = Math.cos(a);
            const yTop = cordY - 0.004 * S;
            const yBot = L.bottleH * dropFrac;
            const tailPts = [];
            for (let k = 0; k <= 6; k++) {
                const y = yTop + (yBot - yTop) * (k / 6);
                const rSafe = evalOuterR(y) + 0.009 * S;
                tailPts.push([sA * rSafe, y, cA * rSafe]);
            }
            const tailGeo = makeTaperedTube(tailPts, [0.005 * S, 0.004 * S, 0.0035 * S], 12, 6);
            bottleGroup.add(makeMesh(`sake_cord_tail_${ti}`, tailGeo, matCord));
            tailGeo.dispose();
        }

        const tagYBot = L.bottleH * 0.44;
        const tagYTop = L.bottleH * 0.62;
        let maxRInTagSpan = 0;
        for (let k = 0; k <= 6; k++) {
            const y = tagYBot + (tagYTop - tagYBot) * (k / 6);
            maxRInTagSpan = Math.max(maxRInTagSpan, evalOuterR(y));
        }
        const tagAng = knotAng + 0.34;
        const rTag = maxRInTagSpan + 0.011 * S;
        const tagW = 0.044 * S;
        const tagH = 0.068 * S;
        const tagD = 0.008 * S;
        const tagMesh = markNamedPart(makeMesh('sake_hanging_tag', makeRoundedBox(tagW, tagH, tagD, 0.003 * S, 2, 2.4), matWood));
        tagMesh.position.set(Math.sin(tagAng) * rTag, (tagYBot + tagYTop) * 0.5, Math.cos(tagAng) * rTag);
        tagMesh.rotation.y = tagAng;
        bottleGroup.add(tagMesh);

        mountSurfaceDecal('sake_tag_seal_decal', tagMesh, matTagDecal, [tagW * 0.84, tagH * 0.84], {
            face: '+z',
            shape: 'rect',
            surfaceOffset: 0.0028 * S,
            parent: bottleGroup
        });
    }

    if (hasServingSet) {
        const trayGroup = makeGroup('sake_serving_tray_group');
        animGroup.add(trayGroup);

        const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayBorder, L.trayRecess, 0.004 * S, { upAxis: '+y' });
        const trayMesh = markNamedPart(makeMesh('sake_cedar_tray', trayGeo, matWood));
        trayMesh.position.set(0, L.trayFootH + L.trayH * 0.5, 0);
        trayGroup.add(trayMesh);
        trayGeo.dispose();

        const footBoxGeo = makeRoundedBox(0.036 * S, L.trayFootH + 0.004 * S, 0.036 * S, 0.004 * S, 2, 2.3);
        const fxOff = L.trayW * 0.5 - 0.034 * S;
        const fzOff = L.trayD * 0.5 - 0.034 * S;
        let fi = 1;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`sake_tray_foot_${fi++}`, footBoxGeo, matStopperWood);
                foot.position.set(sx * fxOff, (L.trayFootH + 0.004 * S) * 0.5, sz * fzOff);
                trayGroup.add(foot);
            }
        }
        footBoxGeo.dispose();

        const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.010 * S, 0.088 * S, 0.003 * S, 2, 2.4));
        for (const [sgn, side] of [[-1, 'l'], [1, 'r']]) {
            const handle = makeMesh(`sake_tray_handle_${side}`, handleGeo, matBrass);
            handle.position.set(sgn * (L.trayW * 0.5 + 0.002 * S), L.trayFootH + L.trayH * 0.62, 0);
            trayGroup.add(handle);
        }
        handleGeo.dispose();

        const cupGroup = makeGroup('sake_ochoko_cup_group');
        cupGroup.position.set(L.cupX, L.bottleY, L.cupZ);
        animGroup.add(cupGroup);

        const cupFootH = 0.010 * S;
        const cupFootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rCupFoot, 0],
            [L.rCupFoot * 1.04, cupFootH],
            [0, cupFootH]
        ], 16));
        cupGroup.add(makeMesh('sake_ochoko_foot', cupFootGeo, matClay));
        cupFootGeo.dispose();

        const cupGeo = makeLatheProfile([
            [0, cupFootH * 0.85],
            [L.rCupFoot * 1.02, cupFootH * 0.85],
            [L.rCupTop * 0.90, L.cupH * 0.52],
            [L.rCupTop, L.cupH],
            [L.rCupTop - 0.006 * S, L.cupH],
            [L.rCupFoot * 0.82, cupFootH + 0.008 * S],
            [0, cupFootH + 0.008 * S]
        ], 20);
        cupGroup.add(markNamedPart(makeMesh('sake_ochoko_cup', cupGeo, matGlaze)));
        cupGeo.dispose();

        const cupRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCupTop - 0.0065 * S, L.cupH - 0.002 * S],
            [L.rCupTop + 0.002 * S, L.cupH - 0.002 * S],
            [L.rCupTop + 0.002 * S, L.cupH + 0.0035 * S],
            [L.rCupTop - 0.0065 * S, L.cupH + 0.0035 * S]
        ], 20));
        cupGroup.add(makeMesh('sake_ochoko_gold_rim', cupRimGeo, matGoldGlow));
        cupRimGeo.dispose();

        const liqY = L.cupH * 0.78;
        const cupLiqGeo = makeLatheProfile([
            [0, cupFootH + 0.012 * S],
            [L.rCupFoot * 0.78, cupFootH + 0.012 * S],
            [L.rCupTop - 0.0085 * S, liqY],
            [0, liqY - 0.002 * S]
        ], 18);
        cupGroup.add(markNamedPart(makeMesh('sake_ochoko_liquid', cupLiqGeo, matLiquid, false)));
        cupLiqGeo.dispose();

        addAutoCollider(trayGroup, { name: 'col_sake_tray', type: 'box', parentNode: animGroup, layer: 'pickup' });
    }

    addSocket('pickup_center', animGroup, [0, L.bottleY + L.bottleH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(bottleGroup, { name: 'col_sake_bottle', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}
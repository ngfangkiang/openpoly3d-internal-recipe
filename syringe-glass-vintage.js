// Asset: syringe_glass_vintage | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Vintage apothecary glass-and-brass syringe with articulated prismatic plunger, dosage scale decal, and optional velvet-lined mahogany cradle.

export const meta = {
    id: 'syringe_glass_vintage',
    name: 'Vintage Glass Syringe',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion', 'medical_item'],
    sceneTags: ['syringe', 'vintage', 'glass', 'apothecary', 'medical', 'alchemy', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.72, min: 0.25, max: 0.90, step: 0.05 },
        hasBrassCage: { type: 'boolean', group: 'structure', default: true },
        hasCradleStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Apothecary Brass',
            values: { rarity: 'epic', accentColor: '', fillRatio: 0.72, hasBrassCage: true, hasCradleStand: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Field Pocket Syringe',
            values: { rarity: 'rare', accentColor: '', fillRatio: 0.35, hasBrassCage: false, hasCradleStand: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Alchemist Injector',
            values: { rarity: 'legendary', accentColor: '', fillRatio: 0.88, hasBrassCage: true, hasCradleStand: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Luminous Night Serum',
            values: { rarity: 'epic', accentColor: '#00E5FF', fillRatio: 0.78, hasBrassCage: true, hasCradleStand: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Crimson Draught',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', fillRatio: 0.60, hasBrassCage: false, hasCradleStand: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['apothecary_elixir_vial', 'vintage_brass_microscope', 'antique_leather_medkit', 'alchemist_mortar_pestle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeCogPoints, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, mountPivotAtLocal, makeOffsetGroup,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.25, 0.90, 0.72);
    const hasBrassCage = options.hasBrassCage !== undefined ? Boolean(options.hasBrassCage) : true;
    const hasCradleStand = options.hasCradleStand !== undefined ? Boolean(options.hasCradleStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasBrassCage, hasCradleStand, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { liquid: '#2FB8C6', brass: '#9BA6B2', wood: '#5E3D26', velvet: '#244A58', enamel: '#F2EFE6' },
        epic: { liquid: '#F2992E', brass: '#D4A24C', wood: '#78462A', velvet: '#7A2736', enamel: '#FAF2E1' },
        legendary: { liquid: '#E03B5A', brass: '#E2AC54', wood: '#4A3123', velvet: '#4A2458', enamel: '#FFF5E6' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const liqHex = resolveHex(accentColor, pal.liquid);

    const barrelLen = 0.210 * S;
    const xBarrelRear = -0.105 * S;
    const xBarrelFront = 0.105 * S;
    const liqMaxSpan = barrelLen - 0.036 * S;
    const liqSpan = liqMaxSpan * fillRatio;
    const xLiqFront = xBarrelFront - 0.012 * S;
    const xLiqRear = xLiqFront - liqSpan;
    const yAxis = hasCradleStand ? 0.132 * S : 0.064 * S;

    const L = strictLayout({
        S,
        yAxis,
        barrelLen,
        xBarrelRear,
        xBarrelFront,
        rBarrel: 0.042 * S,
        rBarrelIn: 0.034 * S,
        rLiquid: 0.0315 * S,
        rCollar: 0.049 * S,
        rHub: 0.022 * S,
        rRod: 0.0085 * S,
        rNeedleBase: 0.0085 * S,
        rNeedleTip: 0.0030 * S,
        needleLen: 0.132 * S,
        xLiqFront,
        xLiqRear,
        liqMaxSpan,
        liqSpan,
        plungerShiftX: -liqSpan,
        rodLen: 0.215 * S,
        plinthW: 0.264 * S,
        plinthH: 0.030 * S,
        plinthD: 0.136 * S,
        footH: 0.020 * S,
        hasBrassCage,
        hasCradleStand
    });

    const matGlass = makeMat('mat_syringe_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matLiquid = makeMat('mat_syringe_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.14, metalness: 0.05,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.32,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matBrass = makeMat('mat_syringe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56,
        hdrMetalness: 0.90, microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_syringe_steel', 'metal_hardware', {
        color: '#C4CFD9', roughness: 0.22, metalness: 0.58,
        hdrMetalness: 0.92, microKind: 'metal'
    });
    const matRubber = makeMat('mat_syringe_rubber', 'secondary_trim', {
        color: '#343A42', roughness: 0.76, metalness: 0.02, microKind: 'rubber'
    });
    const matEnamel = makeMat('mat_syringe_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.42, metalness: 0.04, aoMode: 'warm'
    });
    const matWood = makeMat('mat_syringe_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matVelvet = makeMat('mat_syringe_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });

    const matDosageDecal = makeCanvasDecal('decal_syringe_dosage', (ctx, w, h) => {
        ctx.fillStyle = '#FAF2E1';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3B2C1F';
        ctx.lineWidth = 4;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#2B2118';
        for (let i = 0; i <= 20; i++) {
            const x = 34 + (i / 20) * (w - 68);
            const major = i % 5 === 0;
            const tickH = major ? 34 : 18;
            ctx.fillRect(x - (major ? 2.5 : 1.5), 14, major ? 5 : 3, tickH);
            if (major && i > 0) {
                ctx.font = 'bold 26px serif';
                ctx.textAlign = 'center';
                ctx.fillText(`${i}`, x, 86, 48);
            }
        }
        ctx.font = 'bold 22px serif';
        ctx.textAlign = 'left';
        ctx.fillText('mL', 20, 108, 60);
    }, { width: 512, height: 128, roughness: 0.44, metalness: 0.02, transparent: false });

    const matPlaqueDecal = makeCanvasDecal('decal_apothecary_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#C9963F';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5C3C14';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#36220B';
        ctx.font = 'bold 42px serif';
        ctx.textAlign = 'center';
        ctx.fillText('APOTHECARY', w * 0.5, 92, w - 60);
        ctx.font = '600 28px serif';
        ctx.fillText('NO. 04 · 20 mL', w * 0.5, 148, w - 80);
    }, { width: 512, height: 192, roughness: 0.30, metalness: 0.52, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.liquid);
        if (matByName.mat_syringe_brass) matByName.mat_syringe_brass.color.set(p.brass);
        if (matByName.mat_syringe_wood) matByName.mat_syringe_wood.color.set(p.wood);
        if (matByName.mat_syringe_velvet) matByName.mat_syringe_velvet.color.set(p.velvet);
        if (matByName.mat_syringe_enamel) matByName.mat_syringe_enamel.color.set(p.enamel);
        if (matByName.mat_syringe_liquid) {
            matByName.mat_syringe_liquid.color.set(g);
            setDayEmissive(matByName.mat_syringe_liquid, g, 0.32);
            setNightEmissive(matByName.mat_syringe_liquid, g, 1.45);
        }
    });

    const orientX = (mesh) => {
        mesh.rotation.z = -Math.PI * 0.5;
        mesh.position.set(0, L.yAxis, 0);
        return mesh;
    };

    // 1. Primary Glass Barrel & Opaque Inner Serum + Bubbles
    const glassGeo = makeLatheProfile([
        [0, L.xBarrelRear],
        [L.rBarrel, L.xBarrelRear],
        [L.rBarrel, L.xBarrelFront],
        [0, L.xBarrelFront]
    ], 24);
    animGroup.add(markNamedPart(orientX(makeMesh('syringe_glass_barrel', glassGeo, matGlass, false))));
    glassGeo.dispose();

    const liqGeo = makeLatheProfile([
        [0, L.xLiqRear],
        [L.rLiquid, L.xLiqRear],
        [L.rLiquid, L.xLiqFront],
        [0, L.xLiqFront]
    ], 20);
    animGroup.add(markNamedPart(orientX(makeMesh('syringe_inner_liquid', liqGeo, matLiquid, false))));
    liqGeo.dispose();

    const meniscusGeo = makeLatheProfile([
        [L.rLiquid * 0.55, L.xLiqRear - 0.002 * S],
        [L.rLiquid * 1.01, L.xLiqRear - 0.004 * S],
        [L.rLiquid * 1.01, L.xLiqRear + 0.004 * S],
        [L.rLiquid * 0.55, L.xLiqRear + 0.002 * S]
    ], 18);
    animGroup.add(orientX(makeMesh('syringe_liquid_meniscus', meniscusGeo, matLiquid, false)));
    meniscusGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
    for (const [bi, bxRatio, byOff, bzOff, bs] of [
        [1, 0.22, 0.011, 0.012, 1.0],
        [2, 0.48, -0.008, 0.015, 0.85],
        [3, 0.70, 0.014, -0.010, 0.78],
        [4, 0.86, -0.005, -0.013, 0.90]
    ]) {
        const bx = L.xLiqRear + L.liqSpan * bxRatio;
        const bub = makeMesh(`syringe_bubble_${bi}`, bubbleGeo, matLiquid, false);
        bub.position.set(bx, L.yAxis + byOff * S, bzOff * S);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    // 2. Rear Brass End-Cap, Packing Gland & Butterfly Finger-Grip Wings
    const rearCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.xBarrelRear - 0.024 * S],
        [L.rRod * 2.1, L.xBarrelRear - 0.024 * S],
        [L.rRod * 2.3, L.xBarrelRear - 0.016 * S],
        [L.rCollar * 0.88, L.xBarrelRear - 0.014 * S],
        [L.rCollar, L.xBarrelRear - 0.008 * S],
        [L.rCollar, L.xBarrelRear + 0.018 * S],
        [L.rBarrel + 0.002 * S, L.xBarrelRear + 0.024 * S],
        [0, L.xBarrelRear + 0.024 * S]
    ], 20));
    animGroup.add(markNamedPart(orientX(makeMesh('syringe_rear_collar', rearCollarGeo, matBrass))));
    rearCollarGeo.dispose();

    const lockNutPts = makeCogPoints(12, L.rRod * 2.55, L.rRod * 2.15, 0.48);
    const lockNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lockNutPts, 0.012 * S, 0.002 * S, { axis: 'x', bevelSegments: 2 }));
    const lockNutMesh = makeMesh('syringe_packing_nut', lockNutGeo, matBrass);
    lockNutMesh.position.set(L.xBarrelRear - 0.028 * S, L.yAxis, 0);
    animGroup.add(lockNutMesh);
    lockNutGeo.dispose();

    const wingPts = [
        [-0.011 * S, 0.000],
        [0.011 * S, 0.000],
        [0.013 * S, 0.044 * S],
        [0.008 * S, 0.068 * S],
        [-0.006 * S, 0.072 * S],
        [-0.014 * S, 0.056 * S],
        [-0.012 * S, 0.024 * S]
    ];
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.012 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 2 }));
    for (const [sideTag, sgn] of [['front', 1], ['back', -1]]) {
        const wing = makeMesh(`syringe_wing_${sideTag}`, wingGeo, matBrass);
        wing.position.set(L.xBarrelRear + 0.002 * S, L.yAxis, sgn * (L.rCollar - 0.008 * S));
        if (sgn < 0) wing.rotation.y = Math.PI;
        animGroup.add(markNamedPart(wing));
    }
    wingGeo.dispose();

    // 3. Front Brass Nozzle Collar, Hex Nut, Luer-Lock Hub & Tapered Steel Needle
    const frontCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.xBarrelFront - 0.022 * S],
        [L.rBarrel + 0.002 * S, L.xBarrelFront - 0.022 * S],
        [L.rCollar, L.xBarrelFront - 0.016 * S],
        [L.rCollar, L.xBarrelFront + 0.010 * S],
        [L.rCollar * 0.72, L.xBarrelFront + 0.022 * S],
        [L.rHub * 1.15, L.xBarrelFront + 0.028 * S],
        [0, L.xBarrelFront + 0.028 * S]
    ], 20));
    animGroup.add(markNamedPart(orientX(makeMesh('syringe_front_collar', frontCollarGeo, matBrass))));
    frontCollarGeo.dispose();

    const hexNutGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.xBarrelFront + 0.024 * S],
        [L.rHub * 1.32, L.xBarrelFront + 0.024 * S],
        [L.rHub * 1.32, L.xBarrelFront + 0.044 * S],
        [0, L.xBarrelFront + 0.044 * S]
    ], 6)));
    animGroup.add(orientX(makeMesh('syringe_hex_nut', hexNutGeo, matBrass)));
    hexNutGeo.dispose();

    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.xBarrelFront + 0.040 * S],
        [L.rHub * 0.92, L.xBarrelFront + 0.040 * S],
        [L.rHub * 0.74, L.xBarrelFront + 0.068 * S],
        [L.rNeedleBase * 1.35, L.xBarrelFront + 0.076 * S],
        [0, L.xBarrelFront + 0.076 * S]
    ], 16));
    animGroup.add(markNamedPart(orientX(makeMesh('syringe_luer_hub', hubGeo, matSteel))));
    hubGeo.dispose();

    const xNeedleStart = L.xBarrelFront + 0.070 * S;
    const xNeedleEnd = xNeedleStart + L.needleLen;
    const needleGeo = makeLatheProfile([
        [0, xNeedleStart],
        [L.rNeedleBase, xNeedleStart],
        [L.rNeedleBase * 0.76, xNeedleStart + L.needleLen * 0.35],
        [L.rNeedleTip, xNeedleEnd - 0.010 * S],
        [0, xNeedleEnd]
    ], 14);
    animGroup.add(markNamedPart(orientX(makeMesh('syringe_needle_shaft', needleGeo, matSteel))));
    needleGeo.dispose();

    const dropGeo = makeLatheProfile([
        [0, xNeedleEnd - 0.004 * S],
        [0.0055 * S, xNeedleEnd + 0.002 * S],
        [0.0068 * S, xNeedleEnd + 0.009 * S],
        [0.0038 * S, xNeedleEnd + 0.015 * S],
        [0, xNeedleEnd + 0.017 * S]
    ], 12);
    animGroup.add(orientX(makeMesh('syringe_needle_droplet', dropGeo, matLiquid, false)));
    dropGeo.dispose();

    // 4. Dosage Scale Bridge Bar & 512px Graduated Decal
    const dosageBarGeo = makeRoundedBox(L.barrelLen + 0.010 * S, 0.008 * S, 0.018 * S, 0.0025 * S, 2, 2.3);
    const dosageBar = makeMesh('syringe_dosage_bar', dosageBarGeo, matEnamel);
    dosageBar.position.set(0, L.yAxis + L.rBarrel + 0.009 * S, 0);
    animGroup.add(markNamedPart(dosageBar));
    dosageBarGeo.dispose();
    mountSurfaceDecal('syringe_dosage_decal', dosageBar, matDosageDecal, [L.barrelLen * 0.86, 0.014 * S], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 5. Articulated Prismatic Plunger Assembly (Zeroed Rest Pose + Offset Sink)
    const plungerPivot = mountPivotAtLocal('plunger_pivot', animGroup, [0, L.yAxis, 0], {
        role: 'plunger_slide',
        kind: 'prismatic_slide',
        axes: ['x'],
        limitsMeters: { x: [-L.liqMaxSpan, 0] },
        defaultOpenRatio: fillRatio
    });
    const plungerOffset = makeOffsetGroup(plungerPivot, 'plunger_offset', {
        rot: [0, 0, 0],
        pos: [L.plungerShiftX, 0, 0]
    });

    const orientLocalX = (mesh) => {
        mesh.rotation.z = -Math.PI * 0.5;
        return mesh;
    };

    const gasketGeo = makeLatheProfile([
        [0, L.xLiqFront - 0.026 * S],
        [L.rBarrelIn * 0.96, L.xLiqFront - 0.026 * S],
        [L.rBarrelIn * 0.98, L.xLiqFront - 0.020 * S],
        [L.rBarrelIn * 0.82, L.xLiqFront - 0.014 * S],
        [L.rBarrelIn * 0.98, L.xLiqFront - 0.008 * S],
        [L.rBarrelIn * 0.96, L.xLiqFront - 0.001 * S],
        [0, L.xLiqFront]
    ], 20);
    plungerOffset.add(markNamedPart(orientLocalX(makeMesh('plunger_gasket_stopper', gasketGeo, matRubber))));
    gasketGeo.dispose();

    const washerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.xLiqFront - 0.032 * S],
        [L.rBarrelIn * 0.86, L.xLiqFront - 0.032 * S],
        [L.rBarrelIn * 0.86, L.xLiqFront - 0.024 * S],
        [0, L.xLiqFront - 0.024 * S]
    ], 16));
    plungerOffset.add(orientLocalX(makeMesh('plunger_brass_washer', washerGeo, matBrass)));
    washerGeo.dispose();

    const xRodEnd = L.xLiqFront - L.rodLen;
    const rodGeo = makeLatheProfile([
        [0, xRodEnd],
        [L.rRod, xRodEnd],
        [L.rRod, L.xLiqFront - 0.028 * S],
        [0, L.xLiqFront - 0.028 * S]
    ], 14);
    plungerOffset.add(markNamedPart(orientLocalX(makeMesh('plunger_rod_shaft', rodGeo, matSteel))));
    rodGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, xRodEnd - 0.012 * S],
        [L.rRod * 1.65, xRodEnd - 0.010 * S],
        [L.rRod * 1.65, xRodEnd + 0.010 * S],
        [0, xRodEnd + 0.012 * S]
    ], 14));
    plungerOffset.add(orientLocalX(makeMesh('plunger_thumb_ferrule', ferruleGeo, matBrass)));
    ferruleGeo.dispose();

    const rThumb = 0.034 * S;
    const ringPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        ringPts.push([xRodEnd - 0.008 * S - rThumb + Math.cos(a) * rThumb, 0, Math.sin(a) * rThumb * 1.12]);
    }
    const thumbRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, 0.0068 * S, 24, 10, { closed: true }));
    plungerOffset.add(markNamedPart(makeMesh('plunger_thumb_ring', thumbRingGeo, matBrass)));
    thumbRingGeo.dispose();

    // 6. Optional Windowed Brass Protective Cage
    if (hasBrassCage) {
        const ribR = L.rBarrel + 0.0055 * S;
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const cy = L.yAxis + Math.sin(ang) * ribR;
            const cz = Math.cos(ang) * ribR;
            const ribGeo = makeTaperedTube([
                [L.xBarrelRear + 0.008 * S, cy, cz],
                [0, cy, cz],
                [L.xBarrelFront - 0.008 * S, cy, cz]
            ], 0.0048 * S, 8, 6, { profile: 'strap', normalHint: [0, Math.sin(ang), Math.cos(ang)] });
            animGroup.add(makeMesh(`syringe_cage_rib_${i + 1}`, ribGeo, matBrass));
            ribGeo.dispose();
        }
        const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBarrel + 0.001 * S, -0.011 * S],
            [L.rBarrel + 0.009 * S, -0.009 * S],
            [L.rBarrel + 0.009 * S, 0.009 * S],
            [L.rBarrel + 0.001 * S, 0.011 * S]
        ], 20));
        animGroup.add(markNamedPart(orientX(makeMesh('syringe_cage_midband', midBandGeo, matBrass))));
        midBandGeo.dispose();

        const studGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const stud = makeMesh(`syringe_band_rivet_${i + 1}`, studGeo, matBrass);
            stud.position.set(0, L.yAxis + Math.sin(a) * (L.rBarrel + 0.009 * S), Math.cos(a) * (L.rBarrel + 0.009 * S));
            animGroup.add(stud);
        }
        studGeo.dispose();
    }

    // 7. Optional Sculpted Mahogany & Brass Apothecary Cradle Stand (or Flat-Bottom Resting Lugs)
    if (hasCradleStand) {
        const plinthY = L.footH + L.plinthH * 0.5 - 0.002 * S;
        const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.008 * S, 2, 2.35);
        const plinthMesh = makeMesh('cradle_wood_plinth', plinthGeo, matWood);
        plinthMesh.position.set(0, plinthY, 0);
        animGroup.add(markNamedPart(plinthMesh));
        plinthGeo.dispose();

        const velvetTrayGeo = makeRecessedPanel(
            L.plinthW - 0.026 * S, 0.012 * S, L.plinthD - 0.026 * S,
            0.012 * S, 0.005 * S, 0.0025 * S, { upAxis: '+y' }
        );
        const velvetTray = makeMesh('cradle_velvet_inlay', velvetTrayGeo, matVelvet);
        velvetTray.position.set(0, L.footH + L.plinthH - 0.004 * S, 0);
        animGroup.add(velvetTray);
        velvetTrayGeo.dispose();

        const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.014 * S, 0],
            [0.018 * S, 0.009 * S],
            [0.012 * S, L.footH],
            [0, L.footH]
        ], 14));
        const fx = L.plinthW * 0.42;
        const fz = L.plinthD * 0.36;
        for (const [fi, sx, sz] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
            const foot = makeMesh(`cradle_brass_foot_${fi}`, footGeo, matBrass);
            foot.position.set(sx * fx, 0, sz * fz);
            animGroup.add(foot);
        }
        footGeo.dispose();

        const yokeBotY = L.footH + L.plinthH - 0.008 * S;
        const rYoke = L.rCollar + 0.001 * S;
        const yokePts = [
            [-0.022 * S, yokeBotY],
            [0.022 * S, yokeBotY],
            [0.016 * S, L.yAxis - rYoke - 0.010 * S],
            [rYoke + 0.010 * S, L.yAxis - 0.014 * S],
            [rYoke + 0.002 * S, L.yAxis - 0.008 * S],
            [rYoke * 0.72, L.yAxis - rYoke * 0.68],
            [0, L.yAxis - rYoke + 0.003 * S],
            [-rYoke * 0.72, L.yAxis - rYoke * 0.68],
            [-(rYoke + 0.002 * S), L.yAxis - 0.008 * S],
            [-(rYoke + 0.010 * S), L.yAxis - 0.014 * S],
            [-0.016 * S, L.yAxis - rYoke - 0.010 * S]
        ];
        const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, 0.014 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }));
        for (const [tag, xPos] of [['rear', L.xBarrelRear + 0.006 * S], ['front', L.xBarrelFront - 0.006 * S]]) {
            const yoke = makeMesh(`cradle_yoke_${tag}`, yokeGeo, matBrass);
            yoke.position.set(xPos, 0, 0);
            animGroup.add(markNamedPart(yoke));
        }
        yokeGeo.dispose();

        const plaqueGeo = makeRoundedBox(0.098 * S, 0.022 * S, 0.008 * S, 0.002 * S, 1, 2.3);
        const plaqueMesh = makeMesh('cradle_brass_plaque', plaqueGeo, matBrass);
        plaqueMesh.position.set(0, plinthY, L.plinthD * 0.5 + 0.002 * S);
        animGroup.add(markNamedPart(plaqueMesh));
        plaqueGeo.dispose();
        mountSurfaceDecal('cradle_plaque_decal', plaqueMesh, matPlaqueDecal, [0.088 * S, 0.018 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    } else {
        const lugH = L.yAxis - L.rCollar + 0.008 * S;
        const lugGeo = makeRoundedBox(0.022 * S, lugH, 0.044 * S, 0.004 * S, 1, 2.3);
        for (const [tag, xPos] of [['rear', L.xBarrelRear + 0.006 * S], ['front', L.xBarrelFront - 0.006 * S]]) {
            const lug = makeMesh(`syringe_rest_lug_${tag}`, lugGeo, matBrass);
            lug.position.set(xPos, lugH * 0.5, 0);
            animGroup.add(lug);
        }
        lugGeo.dispose();
    }

    // 8. Sockets & Analytical Colliders
    addSocket('pickup_center', animGroup, [0, L.yAxis, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('vfx_tip', animGroup, [xNeedleEnd, L.yAxis, 0], [0, Math.PI * 0.5, 0], { accepts: ['vfx_trail', 'vfx_impact'] });

    addAutoCollider(animGroup, { name: 'col_syringe_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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
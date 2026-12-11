// Asset: makeshift_crossbow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi makeshift scrap crossbow: salvaged wood tiller, leaf-spring prod, sliding bolt catch, optional pipe scope & foot stirrup.
export const meta = {
    id: 'makeshift_crossbow',
    name: 'Makeshift Crossbow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'prismatic_slide'],
    sceneTags: ['weapon', 'crossbow', 'makeshift', 'scrap', 'survival', 'ranged', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'scrapyard', options: ['scrapyard', 'woodland', 'raider'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        prodSpan: { type: 'number', group: 'proportion', default: 0.72, min: 0.56, max: 0.92, step: 0.04 },
        hasImprovisedScope: { type: 'boolean', group: 'structure', default: true },
        hasFootStirrup: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Scrapyard Marksman', values: { finish: 'scrapyard', accentColor: '', prodSpan: 0.72, hasImprovisedScope: true, hasFootStirrup: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Mini-Bow', values: { finish: 'woodland', accentColor: '', prodSpan: 0.56, hasImprovisedScope: false, hasFootStirrup: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Siege Arbalest', values: { finish: 'raider', accentColor: '', prodSpan: 0.92, hasImprovisedScope: true, hasFootStirrup: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night-Sight Stalker', values: { finish: 'scrapyard', accentColor: '#00E5FF', prodSpan: 0.76, hasImprovisedScope: true, hasFootStirrup: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Raider Iron-Sight', values: { finish: 'raider', accentColor: '#FF6B00', prodSpan: 0.84, hasImprovisedScope: false, hasFootStirrup: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['scrap_rebar_bolt', 'raider_scrap_shield', 'salvage_quiver_pack', 'wasteland_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['scrapyard', 'woodland', 'raider'], 'scrapyard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const prodSpan = clamp(options.prodSpan, 0.56, 0.92, 0.72);
    const hasImprovisedScope = options.hasImprovisedScope !== undefined ? Boolean(options.hasImprovisedScope) : true;
    const hasFootStirrup = options.hasFootStirrup !== undefined ? Boolean(options.hasFootStirrup) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, prodSpan, hasImprovisedScope, hasFootStirrup, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'raider' ? 'epic' : 'rare'
    });

    const PALETTES = {
        scrapyard: { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', steel: '#A8B4C2', brass: '#D4A24C', leather: '#5A3A22', cloth: '#C93B4B', glow: '#FF9E2C' },
        woodland: { wood: '#7D5430', woodDark: '#4F341D', iron: '#323842', steel: '#9AA8B6', brass: '#C49642', leather: '#4A311E', cloth: '#3B8C5A', glow: '#00E5FF' },
        raider: { wood: '#5E402D', woodDark: '#3B261A', iron: '#44332E', steel: '#9098A2', brass: '#D49A42', leather: '#3F281C', cloth: '#B8323E', glow: '#FF6B00' }
    };
    const pal = PALETTES[finish] || PALETTES.scrapyard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rGrip: 0.025 * S,
        gripLen: 0.145 * S,
        stockRearZ: -0.34 * S,
        receiverRearZ: -0.04 * S,
        tillerFrontZ: 0.52 * S,
        tillerW: 0.072 * S,
        tillerH: 0.078 * S,
        tillerCenterY: 0.088 * S,
        railTopY: 0.128 * S,
        boltY: 0.148 * S,
        prodZ: 0.45 * S,
        limbHalfSpan: prodSpan * 0.5 * S,
        limbSweepZ: 0.155 * S,
        catchRestZ: 0.14 * S,
        drawStroke: 0.16 * S,
        muzzleZ: 0.56 * S,
        rBolt: 0.0085 * S,
        rScope: 0.024 * S,
        rPulley: 0.030 * S,
        rRivet: 0.009 * S,
        rStirrup: 0.011 * S
    });

    const matWood = makeMat('mat_xbow_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_xbow_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood'
    });
    const matIron = makeMat('mat_xbow_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_xbow_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_xbow_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matLeather = makeMat('mat_xbow_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matCloth = makeMat('mat_xbow_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_xbow_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_xbow_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.scrapyard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_xbow_wood) matByName.mat_xbow_wood.color.set(p.wood);
        if (matByName.mat_xbow_wood_dark) matByName.mat_xbow_wood_dark.color.set(p.woodDark);
        if (matByName.mat_xbow_iron) matByName.mat_xbow_iron.color.set(p.iron);
        if (matByName.mat_xbow_steel) matByName.mat_xbow_steel.color.set(p.steel);
        if (matByName.mat_xbow_brass) matByName.mat_xbow_brass.color.set(p.brass);
        if (matByName.mat_xbow_leather) matByName.mat_xbow_leather.color.set(p.leather);
        if (matByName.mat_xbow_cloth) matByName.mat_xbow_cloth.color.set(p.cloth);
        if (matByName.mat_xbow_glow) {
            matByName.mat_xbow_glow.color.set(g);
            setDayEmissive(matByName.mat_xbow_glow, g, 0.32);
            setNightEmissive(matByName.mat_xbow_glow, g, 1.55);
        }
    });

    // 1. Ergonomic Pistol Grip (centered at [0,0,0]) & Trigger Assembly
    const gripGroup = markNamedPart(makeGroup('crossbow_grip_assembly'));
    const gripCoreGeo = makeLatheProfile([
        [0, -L.gripLen * 0.56],
        [L.rGrip * 1.18, -L.gripLen * 0.54],
        [L.rGrip * 1.06, -L.gripLen * 0.36],
        [L.rGrip * 0.94, -L.gripLen * 0.06],
        [L.rGrip * 1.02, L.gripLen * 0.24],
        [L.rGrip * 1.15, L.gripLen * 0.54],
        [0, L.gripLen * 0.56]
    ], 14, [0.88, 1.0, 1.18]);
    const gripCore = makeMesh('grip_handle_core', gripCoreGeo, matWoodDark);
    gripCore.rotation.x = -0.22;
    gripGroup.add(gripCore);
    gripCoreGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(L.rGrip * 1.04, -L.gripLen * 0.42, L.gripLen * 0.40, {
        turns: 4.5, width: 0.018 * S, thickness: 0.0055 * S, embed: 0.002 * S, profile: 'strap'
    });
    const gripWrap = makeMesh('grip_leather_wrap', gripWrapGeo, matLeather);
    gripWrap.rotation.x = -0.22;
    gripWrap.scale.set(0.92, 1.0, 1.14);
    gripGroup.add(gripWrap);
    gripWrapGeo.dispose();

    const gripCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.024 * S, 0.064 * S, 0.008 * S, 2, 2.4));
    const gripCap = makeMesh('grip_butt_cap', gripCapGeo, matBrass);
    gripCap.position.set(0, -L.gripLen * 0.56, -0.016 * S);
    gripCap.rotation.x = -0.22;
    gripGroup.add(gripCap);
    gripCapGeo.dispose();

    const trigGuardGeo = makeTaperedTube([
        [0, -0.028 * S, 0.018 * S],
        [0, -0.030 * S, 0.068 * S],
        [0, -0.006 * S, 0.095 * S],
        [0, 0.048 * S, 0.098 * S]
    ], 0.0075 * S, 12, 8, { profile: 'strap', aspect: 1.5, normalHint: [1, 0, 0] });
    gripGroup.add(makeMesh('trigger_guard_loop', trigGuardGeo, matIron));
    trigGuardGeo.dispose();

    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.0, 0.036 * S], [0.016 * S, 0.036 * S], [0.010 * S, 0.006 * S],
        [0.020 * S, -0.014 * S], [0.008 * S, -0.018 * S], [-0.004 * S, 0.008 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }));
    const trigMesh = makeMesh('trigger_blade', trigGeo, matBrass);
    trigMesh.position.set(0, 0.014 * S, 0.048 * S);
    gripGroup.add(trigMesh);
    trigGeo.dispose();
    animGroup.add(gripGroup);

    // 2. Salvaged Plank Buttstock (-Z) & Main Tiller Beam (+Z)
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.stockRearZ, 0.012 * S],
        [L.stockRearZ + 0.015 * S, 0.118 * S],
        [-0.14 * S, 0.122 * S],
        [-0.02 * S, 0.112 * S],
        [-0.02 * S, 0.048 * S],
        [-0.12 * S, 0.042 * S],
        [L.stockRearZ + 0.02 * S, -0.018 * S]
    ], 0.056 * S, 0.010 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2,
        holes: [[
            [-0.27 * S, 0.028 * S], [-0.26 * S, 0.082 * S],
            [-0.15 * S, 0.084 * S], [-0.14 * S, 0.054 * S]
        ]]
    }), 0.10);
    const stockMesh = markNamedPart(makeMesh('crossbow_wood_stock', stockGeo, matWood));
    animGroup.add(stockMesh);
    stockGeo.dispose();

    const buttpadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.152 * S, 0.032 * S, 0.010 * S, 2, 2.4));
    const buttpad = markNamedPart(makeMesh('stock_buttpad', buttpadGeo, matLeather));
    buttpad.position.set(0, 0.050 * S, L.stockRearZ - 0.006 * S);
    animGroup.add(buttpad);
    buttpadGeo.dispose();

    const cheekPadGeo = makeRoundedBox(0.066 * S, 0.030 * S, 0.125 * S, 0.012 * S, 2, 2.5);
    const cheekPad = makeMesh('stock_cheek_rest', cheekPadGeo, matCloth);
    cheekPad.position.set(0, 0.120 * S, -0.21 * S);
    animGroup.add(cheekPad);
    cheekPadGeo.dispose();

    const stockBandGeo = makeRoundedBox(0.068 * S, 0.076 * S, 0.026 * S, 0.006 * S, 2, 2.4);
    const stockBand = makeMesh('stock_neck_clamp', stockBandGeo, matIron);
    stockBand.position.set(0, 0.082 * S, -0.075 * S);
    animGroup.add(stockBand);
    stockBandGeo.dispose();

    const slingRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
    const slingRing = makeMesh('stock_sling_ring', slingRingGeo, matSteel);
    slingRing.position.set(0, -0.012 * S, L.stockRearZ + 0.045 * S);
    slingRing.rotation.y = Math.PI * 0.5;
    animGroup.add(slingRing);
    slingRingGeo.dispose();

    const tillerLen = L.tillerFrontZ - L.receiverRearZ;
    const tillerCenterZ = (L.tillerFrontZ + L.receiverRearZ) * 0.5;
    const tillerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tillerW, L.tillerH, tillerLen, 0.014 * S, 2, 2.35));
    const tillerMesh = markNamedPart(makeMesh('crossbow_main_tiller', tillerGeo, matWood));
    tillerMesh.position.set(0, L.tillerCenterY, tillerCenterZ);
    animGroup.add(tillerMesh);
    tillerGeo.dispose();

    // Recessed steel bolt flight-groove channel along top of tiller
    const railChannelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.tillerW * 0.84, 0.024 * S, tillerLen * 0.94, 0.014 * S, 0.012 * S, 0.003 * S, { upAxis: '+y' }
    ), 0.12);
    const railChannel = markNamedPart(makeMesh('tiller_flight_rail', railChannelGeo, matSteel));
    railChannel.position.set(0, L.railTopY + 0.008 * S, tillerCenterZ + 0.01 * S);
    animGroup.add(railChannel);
    railChannelGeo.dispose();

    // Receiver side plates & makeshift stencil decal
    const plateGeoL = bakeConvexEdgeHighlight(makeRecessedPanel(0.018 * S, 0.072 * S, 0.22 * S, 0.012 * S, 0.006 * S, 0.003 * S, { upAxis: '+x' }), 0.12);
    const plateL = markNamedPart(makeMesh('receiver_side_plate_l', plateGeoL, matIron));
    plateL.position.set(L.tillerW * 0.5 + 0.004 * S, L.tillerCenterY + 0.006 * S, 0.09 * S);
    animGroup.add(plateL);
    plateGeoL.dispose();

    const plateGeoR = bakeConvexEdgeHighlight(makeRecessedPanel(0.018 * S, 0.072 * S, 0.22 * S, 0.012 * S, 0.006 * S, 0.003 * S, { upAxis: '-x' }), 0.12);
    const plateR = markNamedPart(makeMesh('receiver_side_plate_r', plateGeoR, matIron));
    plateR.position.set(-L.tillerW * 0.5 - 0.004 * S, L.tillerCenterY + 0.006 * S, 0.09 * S);
    animGroup.add(plateR);
    plateGeoR.dispose();

    const stencilMat = makeCanvasDecal('mat_xbow_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 52px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SCRAP-04', w * 0.5, h * 0.40, w - 36);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        for (let i = 0; i < 4; i++) {
            const tx = w * 0.26 + i * w * 0.12;
            ctx2d.beginPath();
            ctx2d.moveTo(tx, h * 0.62);
            ctx2d.lineTo(tx - 8, h * 0.84);
            ctx2d.stroke();
        }
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.20, h * 0.78);
        ctx2d.lineTo(w * 0.76, h * 0.68);
        ctx2d.stroke();
    }, { width: 256, height: 128, roughness: 0.45, metalness: 0.20 });
    mountSurfaceDecal('receiver_stencil_decal', plateL, stencilMat, [0.145 * S, 0.044 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Chunky Forend Handguard + Hose Clamps
    const forendGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tillerW * 1.18, 0.056 * S, 0.165 * S, 0.016 * S, 2, 2.5));
    const forendMesh = markNamedPart(makeMesh('crossbow_forend_grip', forendGeo, matCloth));
    forendMesh.position.set(0, L.tillerCenterY - 0.036 * S, 0.255 * S);
    animGroup.add(forendMesh);
    forendGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tillerW * 1.24, L.tillerH * 1.16, 0.022 * S, 0.006 * S, 2, 2.4));
    for (const [idx, cz] of [0.185 * S, 0.335 * S].entries()) {
        const hoseClamp = makeMesh(`tiller_hose_clamp_${idx + 1}`, clampGeo, matBrass);
        hoseClamp.position.set(0, L.tillerCenterY - 0.004 * S, cz);
        animGroup.add(hoseClamp);
    }
    clampGeo.dispose();

    // 3. Leaf-Spring Prod (Bow Limbs), Riser Bracket, Pulleys & Bowstring
    const riserGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.088 * S, -0.042 * S], [0.088 * S, -0.042 * S],
        [0.096 * S, 0.038 * S], [0.048 * S, 0.052 * S],
        [0.038 * S, 0.024 * S], [-0.038 * S, 0.024 * S],
        [-0.048 * S, 0.052 * S], [-0.096 * S, 0.038 * S]
    ], 0.072 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const riserMesh = markNamedPart(makeMesh('crossbow_prod_riser', riserGeo, matIron));
    riserMesh.position.set(0, L.tillerCenterY + 0.006 * S, L.prodZ);
    animGroup.add(riserMesh);
    riserGeo.dispose();

    const prodGroup = markNamedPart(makeGroup('crossbow_prod_assembly'));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const pulleyGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rPulley, -0.016 * S], [L.rPulley, -0.008 * S],
        [L.rPulley * 0.72, -0.004 * S], [L.rPulley * 0.72, 0.004 * S],
        [L.rPulley, 0.008 * S], [L.rPulley, 0.016 * S], [0, 0.016 * S]
    ], 14);
    const limbTips = [];

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const tipX = sgn * L.limbHalfSpan;
        const tipZ = L.prodZ - L.limbSweepZ;
        limbTips.push([tipX, L.boltY, tipZ]);

        const mainLimbGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [sgn * 0.035 * S, L.tillerCenterY + 0.018 * S, L.prodZ + 0.012 * S],
            [sgn * L.limbHalfSpan * 0.36, L.tillerCenterY + 0.034 * S, L.prodZ + 0.004 * S],
            [sgn * L.limbHalfSpan * 0.72, L.boltY - 0.008 * S, L.prodZ - L.limbSweepZ * 0.44],
            [tipX, L.boltY, tipZ]
        ], [0.024 * S, 0.022 * S, 0.017 * S, 0.013 * S], 18, 8, {
            profile: 'strap', aspect: 0.42, normalHint: [0, 0, 1]
        }), 0.14);
        prodGroup.add(makeMesh(`prod_leaf_main_${sideTag}`, mainLimbGeo, matIron));
        mainLimbGeo.dispose();

        // Stacked helper leaf-spring (authentic car-spring scrap detail)
        const helperLimbGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [sgn * 0.042 * S, L.tillerCenterY + 0.018 * S, L.prodZ + 0.028 * S],
            [sgn * L.limbHalfSpan * 0.32, L.tillerCenterY + 0.032 * S, L.prodZ + 0.019 * S],
            [sgn * L.limbHalfSpan * 0.56, L.boltY - 0.010 * S, L.prodZ - L.limbSweepZ * 0.18]
        ], [0.020 * S, 0.018 * S, 0.012 * S], 12, 8, {
            profile: 'strap', aspect: 0.42, normalHint: [0, 0, 1]
        }), 0.12);
        prodGroup.add(makeMesh(`prod_leaf_helper_${sideTag}`, helperLimbGeo, matSteel));
        helperLimbGeo.dispose();

        // Brass leaf-spring clamp collar
        const leafClampGeo = makeRoundedBox(0.022 * S, 0.056 * S, 0.044 * S, 0.005 * S, 2, 2.4);
        const leafClamp = makeMesh(`prod_leaf_clamp_${sideTag}`, leafClampGeo, matBrass);
        leafClamp.position.set(sgn * L.limbHalfSpan * 0.34, L.tillerCenterY + 0.032 * S, L.prodZ + 0.010 * S);
        leafClamp.rotation.y = sgn * 0.18;
        prodGroup.add(leafClamp);
        leafClampGeo.dispose();

        // Limb-tip pulley cam
        const pulley = makeMesh(`prod_pulley_${sideTag}`, pulleyGeo, matBrass);
        pulley.position.set(tipX, L.boltY, tipZ);
        prodGroup.add(pulley);

        const axlePin = makeMesh(`prod_pulley_pin_${sideTag}`, rivetGeo, matSteel);
        axlePin.position.set(tipX, L.boltY + 0.018 * S, tipZ);
        prodGroup.add(axlePin);

        // Riser mounting rivets
        for (const ry of [-0.016 * S, 0.022 * S]) {
            const riv = makeMesh(`riser_rivet_${sideTag}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matSteel);
            riv.position.set(sgn * 0.068 * S, L.tillerCenterY + 0.006 * S + ry, L.prodZ + 0.036 * S);
            prodGroup.add(riv);
        }
    }
    pulleyGeo.dispose();
    rivetGeo.dispose();

    // Taut cable bowstring connecting limb tips to catch latch
    const stringGeo = makeTaperedTube([
        limbTips[0],
        [-0.022 * S, L.boltY, L.catchRestZ + 0.008 * S],
        [0.022 * S, L.boltY, L.catchRestZ + 0.008 * S],
        limbTips[1]
    ], 0.0045 * S, 16, 6, { profile: 'round' });
    prodGroup.add(makeMesh('crossbow_bowstring', stringGeo, matLeather));
    stringGeo.dispose();
    animGroup.add(prodGroup);

    // 4. Sliding Catch & Loaded Scrap Rebar Bolt (prismatic_slide along -Z)
    const recoilSlidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.boltY, L.catchRestZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawStroke, 0] }, defaultOpenRatio: 0
    }));
    const recoilSlideOffset = makeOffsetGroup(recoilSlidePivot, 'recoil_slide_offset', [0, 0, 0], [0, 0, 0]);

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.058 * S, 0.007 * S, 2, 2.4));
    recoilSlideOffset.add(makeMesh('slide_catch_block', latchGeo, matIron));
    latchGeo.dispose();

    const cockBarGeo = makeLatheProfile([
        [0, -0.058 * S], [0.009 * S, -0.056 * S], [0.007 * S, -0.034 * S],
        [0.007 * S, 0.034 * S], [0.009 * S, 0.056 * S], [0, 0.058 * S]
    ], 10);
    const cockBar = makeMesh('slide_cocking_handle', cockBarGeo, matBrass);
    cockBar.rotation.z = Math.PI * 0.5;
    cockBar.position.set(0, 0.004 * S, -0.014 * S);
    recoilSlideOffset.add(cockBar);
    cockBarGeo.dispose();

    // Loaded Makeshift Rebar Bolt sitting in flight groove
    const boltLen = (L.muzzleZ - L.catchRestZ) + 0.03 * S;
    const boltShaftGeo = makeLatheProfile([
        [0, 0], [L.rBolt * 1.15, 0.005 * S], [L.rBolt, boltLen * 0.84],
        [L.rBolt * 1.25, boltLen * 0.88], [0, boltLen * 0.90]
    ], 10);
    const boltShaft = makeMesh('loaded_bolt_shaft', boltShaftGeo, matSteel);
    boltShaft.rotation.x = Math.PI * 0.5;
    boltShaft.position.set(0, 0.003 * S, 0.010 * S);
    recoilSlideOffset.add(boltShaft);
    boltShaftGeo.dispose();

    const broadheadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.020 * S, 0.068 * S, 4)), 0.16);
    const broadhead = makeMesh('loaded_bolt_broadhead', broadheadGeo, matSteel);
    broadhead.rotation.x = Math.PI * 0.5;
    broadhead.position.set(0, 0.003 * S, boltLen - 0.004 * S);
    recoilSlideOffset.add(broadhead);
    broadheadGeo.dispose();

    const fletchGeo = makeBeveledExtrude([
        [0, 0], [0.062 * S, 0], [0.048 * S, 0.022 * S], [0.008 * S, 0.018 * S]
    ], 0.004 * S, 0.001 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 });
    for (const [idx, ang] of [0, 2.094, -2.094].entries()) {
        const fletch = makeMesh(`loaded_bolt_fletch_${idx + 1}`, fletchGeo, matCloth);
        fletch.position.set(0, 0.003 * S, 0.028 * S);
        fletch.rotation.z = ang + (rand() - 0.5) * 0.04;
        recoilSlideOffset.add(fletch);
    }
    fletchGeo.dispose();

    // Glowing tritium front sight bead (mounted off-bore on riser ear so bore stays 100% clear)
    const frontBeadGeo = makeRoundedBox(0.014 * S, 0.022 * S, 0.016 * S, 0.004 * S, 2, 2.4);
    const frontBead = makeMesh('riser_glow_sight_bead', frontBeadGeo, matGlow, false);
    frontBead.position.set(0.044 * S, L.railTopY + 0.024 * S, L.prodZ);
    animGroup.add(frontBead);
    frontBeadGeo.dispose();

    // 5. Optional Improvised Pipe Scope (structure knob)
    if (hasImprovisedScope) {
        const scopeGroup = markNamedPart(makeGroup('improvised_pipe_scope'));
        const scopeY = L.railTopY + 0.068 * S;
        const scopeCenterZ = 0.11 * S;

        const scopeTubeGeo = makeLatheProfile([
            [0, -0.105 * S], [L.rScope * 1.18, -0.105 * S], [L.rScope * 1.18, -0.072 * S],
            [L.rScope * 0.88, -0.058 * S], [L.rScope * 0.88, 0.058 * S],
            [L.rScope * 1.32, 0.074 * S], [L.rScope * 1.32, 0.112 * S], [0, 0.112 * S]
        ], 14);
        const scopeTube = makeMesh('scope_pipe_body', scopeTubeGeo, matIron);
        scopeTube.rotation.x = Math.PI * 0.5;
        scopeTube.position.set(0, scopeY, scopeCenterZ);
        scopeGroup.add(scopeTube);
        scopeTubeGeo.dispose();

        const lensGeoF = new THREE.CircleGeometry(L.rScope * 1.08, 14);
        const lensF = makeMesh('scope_lens_front', lensGeoF, matGlass, false);
        lensF.position.set(0, scopeY, scopeCenterZ + 0.114 * S);
        scopeGroup.add(lensF);
        lensGeoF.dispose();

        const lensGeoB = new THREE.CircleGeometry(L.rScope * 0.96, 14);
        const lensB = makeMesh('scope_lens_rear', lensGeoB, matGlass, false);
        lensB.position.set(0, scopeY, scopeCenterZ - 0.107 * S);
        lensB.rotation.y = Math.PI;
        scopeGroup.add(lensB);
        lensGeoB.dispose();

        // Twin hose-clamp scope mounts straddling bolt rail cleanly
        const mountLegGeo = makeRoundedBox(0.012 * S, 0.056 * S, 0.022 * S, 0.004 * S, 2, 2.4);
        const ringBandGeo = new THREE.TorusGeometry(L.rScope * 0.96, 0.006 * S, 6, 14);
        for (const [idx, mz] of [scopeCenterZ - 0.042 * S, scopeCenterZ + 0.042 * S].entries()) {
            const ringBand = makeMesh(`scope_mount_ring_${idx + 1}`, ringBandGeo, matBrass);
            ringBand.position.set(0, scopeY, mz);
            scopeGroup.add(ringBand);
            for (const sx of [-1, 1]) {
                const leg = makeMesh(`scope_mount_leg_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, mountLegGeo, matIron);
                leg.position.set(sx * (L.tillerW * 0.42), L.railTopY + 0.028 * S, mz);
                scopeGroup.add(leg);
            }
        }
        mountLegGeo.dispose();
        ringBandGeo.dispose();

        // Glowing tritium sight dial on top of scope
        const vialGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.028 * S, 0.005 * S, 2, 2.5);
        const vial = makeMesh('scope_glow_vial', vialGeo, matGlow, false);
        vial.position.set(0, scopeY + L.rScope * 1.05, scopeCenterZ);
        scopeGroup.add(vial);
        vialGeo.dispose();

        animGroup.add(scopeGroup);
    }

    // 6. Optional Rebar Foot Stirrup (strictly below bolt bore corridor)
    if (hasFootStirrup) {
        const stirrupGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [-0.046 * S, L.tillerCenterY - 0.024 * S, L.prodZ + 0.010 * S],
            [-0.068 * S, L.tillerCenterY - 0.064 * S, L.prodZ + 0.088 * S],
            [-0.042 * S, L.tillerCenterY - 0.072 * S, L.prodZ + 0.145 * S],
            [0.042 * S, L.tillerCenterY - 0.072 * S, L.prodZ + 0.145 * S],
            [0.068 * S, L.tillerCenterY - 0.064 * S, L.prodZ + 0.088 * S],
            [0.046 * S, L.tillerCenterY - 0.024 * S, L.prodZ + 0.010 * S]
        ], L.rStirrup, 20, 8, { profile: 'round' }), 0.12);
        animGroup.add(markNamedPart(makeMesh('crossbow_foot_stirrup', stirrupGeo, matIron)));
        stirrupGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.tillerCenterY - 0.062 * S, 0.255 * S], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.boltY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY + 0.022 * S, 0.11 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([tillerMesh, stockMesh, gripGroup], { name: 'col_xbow_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(prodGroup, { name: 'col_xbow_prod', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
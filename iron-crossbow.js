// Asset: iron_crossbow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi forged iron arbalest with recurve steel prod, prismatic bolt-carrier slide, and optional stirrup/windlass.

export const meta = {
    id: 'iron_crossbow',
    name: 'Iron Crossbow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'prismatic_draw', 'energy_core'],
    sceneTags: ['weapon', 'crossbow', 'arbalest', 'iron', 'ranged', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tillerLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.72, max: 1.02, step: 0.06 },
        prodSpan: { type: 'number', group: 'proportion', default: 0.72, min: 0.54, max: 0.90, step: 0.06 },
        hasStirrupAndWindlass: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Iron Arbalest', values: { rarity: 'rare', accentColor: '', tillerLength: 0.86, prodSpan: 0.72, hasStirrupAndWindlass: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Light Crossbow', values: { rarity: 'common', accentColor: '', tillerLength: 0.72, prodSpan: 0.54, hasStirrupAndWindlass: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Heavy Arbalest', values: { rarity: 'epic', accentColor: '', tillerLength: 1.02, prodSpan: 0.90, hasStirrupAndWindlass: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Forged Nightbow', values: { rarity: 'epic', accentColor: '#FF9E2C', tillerLength: 0.90, prodSpan: 0.78, hasStirrupAndWindlass: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide-Limb Hunter', values: { rarity: 'common', accentColor: '#00E5FF', tillerLength: 0.78, prodSpan: 0.84, hasStirrupAndWindlass: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['iron_crossbow_bolt', 'wooden_arrow_quiver', 'ranger_scout_hood', 'medieval_archery_target'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeCogPoints, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tillerLength = clamp(options.tillerLength, 0.72, 1.02, 0.86);
    const prodSpan = clamp(options.prodSpan, 0.54, 0.90, 0.72);
    const hasStirrupAndWindlass = options.hasStirrupAndWindlass !== undefined ? Boolean(options.hasStirrupAndWindlass) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, tillerLength, prodSpan, hasStirrupAndWindlass, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { iron: '#4A525C', steel: '#AEB9C4', brass: '#B68F4A', wood: '#7C532F', leather: '#5A3A22', fletch: '#B84A39', glow: '#FF9E2C' },
        rare: { iron: '#3A414A', steel: '#BDC9D5', brass: '#D4A24C', wood: '#6E4726', leather: '#4B301D', fletch: '#C93B4B', glow: '#FF8C24' },
        epic: { iron: '#2C313A', steel: '#C8D4E2', brass: '#E0AE52', wood: '#543521', leather: '#3A251B', fletch: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tLen = tillerLength * S;
    const pHalf = prodSpan * 0.5 * S;
    const L = strictLayout({
        S,
        tillerLen: tLen,
        stockRearZ: -0.30 * tLen,
        muzzleZ: 0.70 * tLen,
        tillerY: 0.088 * S,
        flightGrooveY: 0.136 * S,
        receiverW: 0.076 * S,
        receiverH: 0.084 * S,
        receiverLen: 0.24 * S,
        receiverZ: 0.055 * S,
        forendW: 0.064 * S,
        forendH: 0.064 * S,
        forendGripZ: 0.30 * tLen,
        prodZ: 0.70 * tLen - 0.065 * S,
        prodHalfSpan: pHalf,
        prodSweepZ: 0.14 * S + 0.12 * pHalf,
        prodY: 0.106 * S,
        nutZ: 0.085 * S,
        drawStroke: 0.075 * S,
        rNut: 0.022 * S,
        rBolt: 0.0085 * S,
        rString: 0.0045 * S,
        rRivet: 0.0085 * S,
        rGear: 0.044 * S,
        hasStirrupAndWindlass: hasStirrupAndWindlass ? 1 : 0
    });

    const matIron = makeMat('mat_cb_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_cb_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.23, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matBrass = makeMat('mat_cb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.27, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_cb_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_cb_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.78, metalness: 0.03, microKind: 'leather'
    });
    const matString = makeMat('mat_cb_string', 'cloth_accent', {
        color: '#D8C8A8', roughness: 0.86, metalness: 0.02, microKind: 'cloth'
    });
    const matFletch = makeMat('mat_cb_fletch', 'cloth_accent', {
        color: pal.fletch, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matEmber = makeMat('mat_cb_ember', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cb_iron) matByName.mat_cb_iron.color.set(p.iron);
        if (matByName.mat_cb_steel) matByName.mat_cb_steel.color.set(p.steel);
        if (matByName.mat_cb_brass) matByName.mat_cb_brass.color.set(p.brass);
        if (matByName.mat_cb_wood) matByName.mat_cb_wood.color.set(p.wood);
        if (matByName.mat_cb_leather) matByName.mat_cb_leather.color.set(p.leather);
        if (matByName.mat_cb_fletch) matByName.mat_cb_fletch.color.set(p.fletch);
        if (matByName.mat_cb_ember) {
            matByName.mat_cb_ember.color.set(g);
            setDayEmissive(matByName.mat_cb_ember, g, 0.30);
            setNightEmissive(matByName.mat_cb_ember, g, 1.45);
        }
    });

    // 1. Ergonomic Pistol Grip centered strictly at [0, 0, 0] + Leather Wraps & Trigger Guard
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, -0.072 * S], [0.022 * S, -0.064 * S], [0.036 * S, 0.068 * S],
        [0.010 * S, 0.088 * S], [-0.034 * S, 0.074 * S], [-0.024 * S, 0.008 * S]
    ], 0.044 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.10);
    const gripMesh = markNamedPart(makeMesh('crossbow_pistol_grip', gripGeo, matWood));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gripWrapPts = [
        [-0.026 * S, -0.038 * S, 0], [0.025 * S, -0.030 * S, 0], [0.026 * S, 0.015 * S, 0],
        [-0.025 * S, 0.024 * S, 0]
    ];
    for (let i = 0; i < 3; i++) {
        const wy = (-0.044 + i * 0.034) * S;
        const wz = (-0.006 + i * 0.008) * S;
        const wrapGeo = makeRoundedBox(0.052 * S, 0.020 * S, 0.056 * S, 0.006 * S, 2, 2.4);
        const wrap = makeMesh(`grip_leather_band_${i}`, wrapGeo, matLeather);
        wrap.position.set(0, wy, wz);
        wrap.rotation.x = -0.18;
        animGroup.add(wrap);
        wrapGeo.dispose();
    }
    void gripWrapPts;

    const pommelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.022 * S, 0.066 * S, 0.008 * S, 2, 2.5));
    const pommelCap = makeMesh('grip_pommel_cap', pommelCapGeo, matBrass);
    pommelCap.position.set(0, -0.072 * S, -0.006 * S);
    pommelCap.rotation.x = -0.14;
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    const guardLoopGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0, -0.022 * S, 0.020 * S],
        [0, -0.032 * S, 0.062 * S],
        [0, -0.006 * S, 0.098 * S],
        [0, 0.056 * S, 0.104 * S]
    ], [0.009 * S, 0.010 * S, 0.010 * S, 0.009 * S], 14, 8, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] }), 0.12);
    const guardLoop = markNamedPart(makeMesh('crossbow_trigger_guard', guardLoopGeo, matIron));
    animGroup.add(guardLoop);
    guardLoopGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, L.tillerY - 0.036 * S, 0.056 * S], {
        role: 'trigger_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 0] }
    }));
    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.008 * S, 0.012 * S], [0.012 * S, 0.006 * S], [0.004 * S, -0.044 * S], [-0.016 * S, -0.056 * S], [-0.018 * S, -0.038 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    triggerPivot.add(makeMesh('iron_trigger_lever', trigGeo, matSteel));
    trigGeo.dispose();

    // 2. Sculpted Walnut Buttstock, Cheek Pad & Forged Iron Buttplate
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.stockRearZ + 0.022 * S, L.tillerY - 0.088 * S],
        [-0.085 * S, L.tillerY - 0.052 * S],
        [-0.015 * S, L.tillerY - 0.036 * S],
        [-0.015 * S, L.tillerY + 0.034 * S],
        [-0.11 * S, L.tillerY + 0.038 * S],
        [L.stockRearZ + 0.020 * S, L.tillerY + 0.030 * S]
    ], 0.058 * S, 0.011 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.08);
    const buttstock = markNamedPart(makeMesh('crossbow_buttstock', stockGeo, matWood));
    animGroup.add(buttstock);
    stockGeo.dispose();

    const buttPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.stockRearZ - 0.006 * S, L.tillerY - 0.094 * S],
        [L.stockRearZ + 0.028 * S, L.tillerY - 0.090 * S],
        [L.stockRearZ + 0.026 * S, L.tillerY + 0.034 * S],
        [L.stockRearZ - 0.006 * S, L.tillerY + 0.036 * S]
    ], 0.068 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const buttPlate = markNamedPart(makeMesh('crossbow_buttplate', buttPlateGeo, matIron));
    animGroup.add(buttPlate);
    buttPlateGeo.dispose();

    const cheekPadGeo = makeRoundedBox(0.068 * S, 0.026 * S, 0.125 * S, 0.010 * S, 2, 2.4);
    const cheekPad = makeMesh('stock_cheek_pad', cheekPadGeo, matLeather);
    cheekPad.position.set(0, L.tillerY + 0.036 * S, L.stockRearZ + 0.115 * S);
    animGroup.add(cheekPad);
    cheekPadGeo.dispose();

    // 3. Heavy Forged-Iron Central Receiver & Recessed Side Lockplates
    const recGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, L.receiverH, L.receiverLen, 0.013 * S, 2, 2.45), 0.14);
    const receiver = markNamedPart(makeMesh('crossbow_iron_receiver', recGeo, matIron));
    receiver.position.set(0, L.tillerY, L.receiverZ);
    animGroup.add(receiver);
    recGeo.dispose();

    for (const sx of [-1, 1]) {
        const plateGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            0.018 * S, L.receiverH * 0.72, L.receiverLen * 0.78, 0.010 * S, 0.006 * S, 0.003 * S,
            { face: sx > 0 ? '+x' : '-x' }
        ), 0.14);
        const plate = makeMesh(`receiver_lockplate_${sx > 0 ? 'l' : 'r'}`, plateGeo, matSteel);
        plate.position.set(sx * (L.receiverW * 0.5 + 0.006 * S), L.tillerY, L.receiverZ);
        animGroup.add(plate);
        plateGeo.dispose();
    }

    // Heraldic Iron Forge Stamp Decal on Receiver Side Lockplates
    const crestMat = makeCanvasDecal('mat_cb_forge_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = pal.steel;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.20, h * 0.50);
        ctx2d.lineTo(w * 0.80, h * 0.50);
        ctx2d.moveTo(w * 0.64, h * 0.30);
        ctx2d.lineTo(w * 0.82, h * 0.50);
        ctx2d.lineTo(w * 0.64, h * 0.70);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.34, h * 0.50, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.32 });
    mountSurfaceDecal('receiver_crest_l', buttstock, crestMat, [0.068 * S, 0.068 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0.0, -0.008 * S], parent: animGroup
    });
    mountSurfaceDecal('receiver_crest_r', buttstock, crestMat, [0.068 * S, 0.068 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [0.0, -0.008 * S], parent: animGroup
    });

    // 4. Carved Walnut Forend Tiller + Iron Flight-Track Rails
    const forendStartZ = L.receiverZ + L.receiverLen * 0.45;
    const forendEndZ = L.muzzleZ - 0.025 * S;
    const forendLen = Math.max(0.18 * S, forendEndZ - forendStartZ);
    const forendMidZ = (forendStartZ + forendEndZ) * 0.5;
    const forendGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.forendW, L.forendH, forendLen, 0.012 * S, 2, 2.4), 0.08);
    const forend = markNamedPart(makeMesh('crossbow_forend_tiller', forendGeo, matWood));
    forend.position.set(0, L.tillerY - 0.004 * S, forendMidZ);
    animGroup.add(forend);
    forendGeo.dispose();

    const railLen = forendLen + 0.08 * S;
    const railMidZ = forendMidZ - 0.03 * S;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.018 * S, railLen, 0.004 * S, 2, 2.4), 0.15);
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`flight_track_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matSteel);
        rail.position.set(sx * 0.022 * S, L.tillerY + 0.036 * S, railMidZ);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const underGripGeo = makeRoundedBox(L.forendW * 0.86, 0.024 * S, forendLen * 0.46, 0.008 * S, 2, 2.4);
    const underGrip = makeMesh('forend_leather_grip', underGripGeo, matLeather);
    underGrip.position.set(0, L.tillerY - 0.036 * S, L.forendGripZ);
    animGroup.add(underGrip);
    underGripGeo.dispose();

    // 5. Heavy Forged-Iron Prod Nose Collar & Lashing Bands
    const noseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.094 * S, 0.092 * S, 0.014 * S, 2, 2.45), 0.15);
    const noseBlock = markNamedPart(makeMesh('crossbow_prod_collar', noseGeo, matIron));
    noseBlock.position.set(0, L.tillerY + 0.004 * S, L.prodZ);
    animGroup.add(noseBlock);
    noseGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.080 * S, 0.078 * S, 0.026 * S, 0.006 * S, 2, 2.4), 0.14);
    for (let i = 0; i < 2; i++) {
        const band = makeMesh(`tiller_iron_band_${i}`, bandGeo, matBrass);
        band.position.set(0, L.tillerY - 0.003 * S, forendStartZ + forendLen * (0.28 + i * 0.42));
        animGroup.add(band);
    }
    bandGeo.dispose();

    // 6. Laminated Steel Recurve Prod Limbs (Left & Right) + Nock Tips
    const prodLimbMeshes = [];
    const prodTipZ = L.prodZ - L.prodSweepZ;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const limbPath = [
            [sx * 0.028 * S, L.prodY, L.prodZ + 0.008 * S],
            [sx * L.prodHalfSpan * 0.36, L.prodY, L.prodZ - L.prodSweepZ * 0.16],
            [sx * L.prodHalfSpan * 0.74, L.prodY + 0.004 * S, L.prodZ - L.prodSweepZ * 0.62],
            [sx * L.prodHalfSpan, L.prodY + 0.010 * S, prodTipZ]
        ];
        const limbGeo = bakeConvexEdgeHighlight(makeLoftSurface(limbPath, [
            { t: 0.0, profile: 'rect', scaleX: 0.044 * S, scaleY: 0.028 * S },
            { t: 0.38, profile: 'rect', scaleX: 0.036 * S, scaleY: 0.022 * S },
            { t: 0.76, profile: 'rect', scaleX: 0.026 * S, scaleY: 0.017 * S },
            { t: 1.0, profile: 'rect', scaleX: 0.018 * S, scaleY: 0.014 * S }
        ], { tubularSeg: 14, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }), 0.16);
        const limb = markNamedPart(makeMesh(`prod_limb_${tag}`, limbGeo, matSteel));
        animGroup.add(limb);
        prodLimbMeshes.push(limb);
        limbGeo.dispose();

        const leafPath = [
            [sx * 0.032 * S, L.prodY, L.prodZ + 0.022 * S],
            [sx * L.prodHalfSpan * 0.28, L.prodY, L.prodZ - L.prodSweepZ * 0.09 + 0.016 * S],
            [sx * L.prodHalfSpan * 0.56, L.prodY + 0.002 * S, L.prodZ - L.prodSweepZ * 0.36 + 0.012 * S]
        ];
        const leafGeo = bakeConvexEdgeHighlight(makeLoftSurface(leafPath, [
            { t: 0.0, profile: 'rect', scaleX: 0.034 * S, scaleY: 0.012 * S },
            { t: 0.55, profile: 'rect', scaleX: 0.028 * S, scaleY: 0.010 * S },
            { t: 1.0, profile: 'rect', scaleX: 0.018 * S, scaleY: 0.007 * S }
        ], { tubularSeg: 10, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }), 0.14);
        animGroup.add(makeMesh(`prod_leaf_spring_${tag}`, leafGeo, matIron));
        leafGeo.dispose();

        const nockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.034 * S, 0.030 * S, 0.008 * S, 2, 2.4), 0.15);
        const nock = makeMesh(`prod_nock_${tag}`, nockGeo, matBrass);
        nock.position.set(sx * (L.prodHalfSpan + 0.006 * S), L.prodY + 0.010 * S, prodTipZ - 0.004 * S);
        animGroup.add(nock);
        nockGeo.dispose();
    }

    // 7. Tensioned Braided Bowstring & Center Leather Serving
    const stringGeo = makeTaperedTube([
        [-L.prodHalfSpan, L.prodY + 0.010 * S, prodTipZ - 0.008 * S],
        [-0.042 * S, L.flightGrooveY, L.nutZ - 0.004 * S],
        [0, L.flightGrooveY, L.nutZ - 0.006 * S],
        [0.042 * S, L.flightGrooveY, L.nutZ - 0.004 * S],
        [L.prodHalfSpan, L.prodY + 0.010 * S, prodTipZ - 0.008 * S]
    ], [L.rString, L.rString * 1.15, L.rString * 1.4, L.rString * 1.15, L.rString], 18, 6);
    const bowstring = markNamedPart(makeMesh('crossbow_bowstring', stringGeo, matString));
    animGroup.add(bowstring);
    stringGeo.dispose();

    // 8. Prismatic Bolt-Carrier / Rolling Nut Slide + Loaded Iron Quarrel Bolt
    const slidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.flightGrooveY, L.nutZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawStroke, 0] }, defaultOpenRatio: 0
    }));

    const nutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [L.rNut * 0.85, -0.022 * S], [L.rNut, -0.014 * S],
        [L.rNut, 0.014 * S], [L.rNut * 0.85, 0.022 * S], [0, 0.022 * S]
    ], 14), 0.14);
    nutGeo.rotateZ(-Math.PI * 0.5);
    const nutMesh = makeMesh('crossbow_rolling_nut', nutGeo, matSteel);
    nutMesh.position.set(0, -0.008 * S, 0);
    slidePivot.add(nutMesh);
    nutGeo.dispose();

    const boltLen = Math.max(0.36 * S, (L.muzzleZ - L.nutZ) - 0.016 * S);
    const shaftLen = boltLen - 0.072 * S;
    const shaftGeo = makeLatheProfile([
        [0, 0], [L.rBolt * 0.9, 0.006 * S], [L.rBolt, 0.02 * S],
        [L.rBolt * 1.05, shaftLen], [0, shaftLen + 0.004 * S]
    ], 10);
    shaftGeo.rotateX(Math.PI * 0.5);
    const boltShaft = markNamedPart(makeMesh('iron_quarrel_shaft', shaftGeo, matWood));
    boltShaft.position.set(0, 0.004 * S, 0.012 * S);
    slidePivot.add(boltShaft);
    shaftGeo.dispose();

    const headGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.020 * S, 0.078 * S, 4)), 0.18);
    headGeo.rotateX(Math.PI * 0.5);
    const boltHead = markNamedPart(makeMesh('iron_quarrel_broadhead', headGeo, matSteel));
    boltHead.position.set(0, 0.004 * S, 0.012 * S + shaftLen + 0.036 * S);
    slidePivot.add(boltHead);
    headGeo.dispose();

    const fletchGeo = makeBeveledExtrude([
        [0, 0], [0.078 * S, 0.002 * S], [0.068 * S, 0.024 * S], [0.014 * S, 0.028 * S]
    ], 0.004 * S, 0.0012 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 });
    for (const sx of [-1, 1]) {
        const vane = makeMesh(`quarrel_fletch_${sx > 0 ? 'l' : 'r'}`, fletchGeo, matFletch);
        vane.position.set(sx * 0.006 * S, 0.005 * S, 0.028 * S);
        vane.rotation.z = sx * -0.95;
        slidePivot.add(vane);
    }
    fletchGeo.dispose();

    // 9. Focal Forge-Ember Sight Core under core_pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.tillerY + 0.056 * S, L.receiverZ - 0.068 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    corePivot.add(makeMesh('crossbow_sight_core', gemGeo, matEmber, false));
    gemGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.020 * S, 0.044 * S, 0.006 * S, 2, 2.4), 0.14);
    const bezel = makeMesh('sight_core_bezel', bezelGeo, matBrass);
    bezel.position.set(0, L.tillerY + 0.042 * S, L.receiverZ - 0.068 * S);
    animGroup.add(bezel);
    bezelGeo.dispose();

    // 10. Domed Rivets on Receiver & Nose Collar
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const rz of [L.receiverZ - 0.082 * S, L.receiverZ + 0.082 * S]) {
            const riv = makeMesh(`receiver_rivet_${sx > 0 ? 'l' : 'r'}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.receiverW * 0.5 + 0.015 * S), L.tillerY + 0.020 * S, rz);
            animGroup.add(riv);
        }
        const noseRiv = makeMesh(`nose_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        noseRiv.position.set(sx * 0.048 * S, L.tillerY + 0.026 * S, L.prodZ);
        animGroup.add(noseRiv);
    }
    rivetGeo.dispose();

    // 11. Structure Knob: Forged Foot Stirrup (below bore), Open Sight Arch & Asymmetric Side Windlass Crank
    if (hasStirrupAndWindlass) {
        // Foot stirrup drops cleanly BELOW the flight groove so the +Z bore corridor is 100% unobstructed
        const stirrupGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [-0.036 * S, L.tillerY - 0.024 * S, L.prodZ + 0.024 * S],
            [-0.068 * S, L.tillerY - 0.095 * S, L.muzzleZ + 0.036 * S],
            [0, L.tillerY - 0.118 * S, L.muzzleZ + 0.068 * S],
            [0.068 * S, L.tillerY - 0.095 * S, L.muzzleZ + 0.036 * S],
            [0.036 * S, L.tillerY - 0.024 * S, L.prodZ + 0.024 * S]
        ], 0.011 * S, 18, 8, { profile: 'strap', aspect: 0.65, normalHint: [0, 1, 0] }), 0.14);
        const stirrup = markNamedPart(makeMesh('crossbow_foot_stirrup', stirrupGeo, matIron));
        animGroup.add(stirrup);
        stirrupGeo.dispose();

        // Twin open U-notch rear sight posts flanking the core bezel (no overhead bar blocking +Z bore)
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.040 * S, 0.016 * S, 0.003 * S, 2, 2.4), 0.14);
        for (const sx of [-1, 1]) {
            const post = makeMesh(`rear_sight_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matIron);
            post.position.set(sx * 0.030 * S, L.tillerY + 0.056 * S, L.receiverZ - 0.068 * S);
            animGroup.add(post);
        }
        postGeo.dispose();

        // Asymmetric Hero Accent: Forged Windlass Ratchet Gear & Crank Handle on +X side of receiver
        const gearPts = makeCogPoints(10, L.rGear, L.rGear * 0.76, 0.45);
        const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts, 0.016 * S, 0.003 * S, { axis: 'x', bevelSegments: 2 }), 0.16);
        const ratchetGear = markNamedPart(makeMesh('windlass_ratchet_gear', gearGeo, matSteel));
        ratchetGear.position.set(L.receiverW * 0.5 + 0.026 * S, L.tillerY - 0.006 * S, L.receiverZ - 0.045 * S);
        animGroup.add(ratchetGear);
        gearGeo.dispose();

        const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.020 * S, 0.095 * S, 0.004 * S, 2, 2.4), 0.14);
        const crankArm = makeMesh('windlass_crank_arm', crankArmGeo, matIron);
        crankArm.position.set(L.receiverW * 0.5 + 0.042 * S, L.tillerY - 0.024 * S, L.receiverZ - 0.078 * S);
        crankArm.rotation.x = 0.42;
        animGroup.add(crankArm);
        crankArmGeo.dispose();

        const knobGeo = makeLatheProfile([
            [0, 0], [0.011 * S, 0.004 * S], [0.015 * S, 0.028 * S],
            [0.012 * S, 0.052 * S], [0, 0.058 * S]
        ], 12);
        knobGeo.rotateZ(-Math.PI * 0.5);
        const crankKnob = makeMesh('windlass_crank_knob', knobGeo, matWood);
        crankKnob.position.set(L.receiverW * 0.5 + 0.046 * S, L.tillerY - 0.040 * S, L.receiverZ - 0.114 * S);
        animGroup.add(crankKnob);
        knobGeo.dispose();
    }

    // 12. Standard Ranged Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.tillerY - 0.048 * S, L.forendGripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.flightGrooveY, L.muzzleZ + 0.014 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.tillerY + 0.054 * S, L.receiverZ - 0.068 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([buttstock, receiver, forend, noseBlock, gripMesh], {
        name: 'col_crossbow_tiller', type: 'box', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider(prodLimbMeshes, {
        name: 'col_crossbow_prod', type: 'box', parentNode: animGroup, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
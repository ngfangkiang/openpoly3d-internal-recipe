// Asset: dwarven_heavy_crossbow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Z muzzle)
// 5-layer dwarven chunky vinyl_chibi heavy crossbow with prismatic draw carriage & forge core

export const meta = {
    id: 'dwarven_heavy_crossbow',
    name: 'Dwarven Heavy Crossbow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core', 'prismatic_draw'],
    sceneTags: ['weapon', 'crossbow', 'dwarven', 'ranged', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.74, min: 0.62, max: 0.88, step: 0.06 },
        prodSpan: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.96, step: 0.08 },
        hasIronSightAndCrank: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Khazad Siege Arbalest', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.74, prodSpan: 0.78, hasIronSightAndCrank: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tunnel Scout Bow', values: { rarity: 'rare', accentColor: '', barrelLength: 0.62, prodSpan: 0.62, hasIronSightAndCrank: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Wallbreaker', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.88, prodSpan: 0.96, hasIronSightAndCrank: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Forge-Ember Nightwatch', values: { rarity: 'epic', accentColor: '#FF6B00', barrelLength: 0.76, prodSpan: 0.82, hasIronSightAndCrank: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Recurve Striker', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.68, prodSpan: 0.92, hasIronSightAndCrank: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dwarven_warhammer', 'dwarven_runic_bolt', 'dwarven_forge_shield', 'dwarven_ironbreaker_dwarf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeDiamondBlade,
        makeFaceted, makeCogPoints, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.62, 0.88, 0.74);
    const prodSpan = clamp(options.prodSpan, 0.62, 0.96, 0.78);
    const hasIronSightAndCrank = options.hasIronSightAndCrank !== undefined ? Boolean(options.hasIronSightAndCrank) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, prodSpan, hasIronSightAndCrank, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#7C5331', leather: '#4E3422', iron: '#444C58', steel: '#B6C2CE', brass: '#B89152', string: '#C6B494', glow: '#FF9E2C' },
        epic: { wood: '#593A28', leather: '#3A2622', iron: '#343A46', steel: '#A8B6C8', brass: '#C49A48', string: '#BEB098', glow: '#00E5FF' },
        legendary: { wood: '#6E4726', leather: '#4B301E', iron: '#3A414A', steel: '#C2CEDB', brass: '#D4A24C', string: '#D0BE9C', glow: '#FF6B00' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        barrelLen: barrelLength * S,
        prodHalfSpan: prodSpan * 0.5 * S,
        stockLen: 0.34 * S,
        stockW: 0.072 * S,
        tillerW: 0.088 * S,
        tillerH: 0.086 * S,
        tillerCenterY: 0.086 * S,
        railTopY: 0.132 * S,
        boltAxisY: 0.150 * S,
        rGrip: 0.025 * S,
        gripLen: 0.145 * S,
        foreGripY: 0.022 * S,
        foreGripZ: barrelLength * 0.44 * S,
        prodZ: barrelLength * 0.86 * S,
        prodY: 0.098 * S,
        yokeW: 0.148 * S,
        yokeH: 0.106 * S,
        yokeD: 0.128 * S,
        carriageZ: barrelLength * 0.30 * S,
        drawStroke: 0.15 * S,
        coreY: 0.086 * S,
        coreZ: barrelLength * 0.56 * S,
        rCore: 0.030 * S,
        rCam: 0.038 * S,
        rBolt: 0.0085 * S,
        rRivet: 0.0095 * S,
        rCrank: 0.056 * S,
        crankY: 0.078 * S,
        crankZ: -0.145 * S,
        stirrupY: 0.044 * S,
        muzzleZ: barrelLength * S + 0.045 * S,
        hasIronSightAndCrank
    });

    const matWood = makeMat('mat_xbow_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matLeather = makeMat('mat_xbow_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matIron = makeMat('mat_xbow_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, microKind: 'metal', weathering: roleProfile.weatheringPreset });
    const matSteel = makeMat('mat_xbow_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_xbow_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matString = makeMat('mat_xbow_string', 'cloth_accent', { color: pal.string, roughness: 0.84, metalness: 0.02, microKind: 'cloth' });
    const matGem = makeMat('mat_xbow_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_xbow_wood) matByName.mat_xbow_wood.color.set(p.wood);
        if (matByName.mat_xbow_leather) matByName.mat_xbow_leather.color.set(p.leather);
        if (matByName.mat_xbow_iron) matByName.mat_xbow_iron.color.set(p.iron);
        if (matByName.mat_xbow_steel) matByName.mat_xbow_steel.color.set(p.steel);
        if (matByName.mat_xbow_brass) matByName.mat_xbow_brass.color.set(p.brass);
        if (matByName.mat_xbow_string) matByName.mat_xbow_string.color.set(p.string);
        if (matByName.mat_xbow_gem) {
            matByName.mat_xbow_gem.color.set(g);
            setDayEmissive(matByName.mat_xbow_gem, g, 0.35);
            setNightEmissive(matByName.mat_xbow_gem, g, 1.50);
        }
    });

    const gripGroup = markNamedPart(makeGroup('crossbow_grip_assembly'));
    const gripCoreGeo = makeRoundedBox(L.rGrip * 1.95, L.gripLen, L.rGrip * 2.25, 0.012 * S, 2, 2.45);
    const gripCore = makeMesh('crossbow_grip_core', gripCoreGeo, matWood);
    gripCore.position.set(0, -0.018 * S, -0.004 * S);
    gripCore.rotation.x = 0.22;
    gripGroup.add(gripCore);
    gripCoreGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(L.rGrip * 1.12, -L.gripLen * 0.42, L.gripLen * 0.36, {
        turns: 4.5, samples: 48, thickness: 0.0045 * S, width: 0.016 * S, embed: 0.002 * S, profile: 'strap'
    });
    const gripWrap = makeMesh('crossbow_grip_wrap', gripWrapGeo, matLeather);
    gripWrap.position.set(0, -0.018 * S, -0.004 * S);
    gripWrap.rotation.x = 0.22;
    gripGroup.add(gripWrap);
    gripWrapGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rGrip * 1.48, 0.006 * S], [L.rGrip * 1.62, 0.018 * S],
        [L.rGrip * 1.32, 0.032 * S], [0, 0.036 * S]
    ], 12));
    const gripPommel = makeMesh('crossbow_grip_pommel', pommelGeo, matBrass);
    gripPommel.position.set(0, -0.098 * S, -0.022 * S);
    gripPommel.rotation.x = 0.22;
    gripGroup.add(gripPommel);
    pommelGeo.dispose();

    const trigGuardGeo = makeTaperedTube([
        [0, 0.048 * S, 0.016 * S], [0, -0.016 * S, 0.048 * S],
        [0, -0.018 * S, 0.106 * S], [0, 0.048 * S, 0.128 * S]
    ], 0.0085 * S, 18, 8, { profile: 'strap', aspect: 0.45, widthHint: [1, 0, 0] });
    gripGroup.add(makeMesh('crossbow_trigger_guard', trigGuardGeo, matBrass));
    trigGuardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.056 * S, 0.052 * S], [0.082 * S, 0.052 * S],
        [0.072 * S, 0.006 * S], [0.052 * S, -0.004 * S], [0.046 * S, 0.012 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }));
    gripGroup.add(makeMesh('crossbow_trigger', triggerGeo, matSteel));
    triggerGeo.dispose();
    animGroup.add(gripGroup);

    const stockGroup = markNamedPart(makeGroup('crossbow_stock_assembly'));
    const stockGeo = makeBeveledExtrude([
        [-L.stockLen, -0.048 * S], [-L.stockLen + 0.018 * S, 0.076 * S],
        [-0.14 * S, 0.104 * S], [0.02 * S, 0.118 * S],
        [0.02 * S, 0.040 * S], [-0.12 * S, 0.024 * S], [-L.stockLen + 0.03 * S, -0.052 * S]
    ], L.stockW, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 });
    stockGroup.add(makeMesh('crossbow_buttstock', stockGeo, matWood));
    stockGeo.dispose();

    const buttPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stockW * 1.18, 0.148 * S, 0.032 * S, 0.010 * S, 2, 2.5));
    const buttPlate = makeMesh('crossbow_buttplate', buttPlateGeo, matIron);
    buttPlate.position.set(0, 0.016 * S, -L.stockLen - 0.006 * S);
    buttPlate.rotation.x = -0.06;
    stockGroup.add(buttPlate);
    buttPlateGeo.dispose();

    const cheekPadGeo = makeRoundedBox(L.stockW * 1.24, 0.048 * S, 0.145 * S, 0.012 * S, 2, 2.4);
    const cheekPad = makeMesh('crossbow_cheek_pad', cheekPadGeo, matLeather);
    cheekPad.position.set(0, 0.084 * S, -0.215 * S);
    cheekPad.rotation.x = 0.14;
    stockGroup.add(cheekPad);
    cheekPadGeo.dispose();

    const stockCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stockW * 1.32, 0.096 * S, 0.044 * S, 0.010 * S, 2, 2.5));
    const stockCollar = makeMesh('crossbow_stock_collar', stockCollarGeo, matBrass);
    stockCollar.position.set(0, 0.078 * S, -0.042 * S);
    stockGroup.add(stockCollar);
    stockCollarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-0.032 * S, 0.052 * S]) {
            const riv = makeMesh(`buttplate_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * L.stockW * 0.56, sy, -L.stockLen - 0.008 * S);
            stockGroup.add(riv);
        }
    }
    animGroup.add(stockGroup);

    const tillerGroup = markNamedPart(makeGroup('crossbow_tiller_assembly'));
    const tillerGeo = makeRoundedBox(L.tillerW, L.tillerH, L.barrelLen, 0.014 * S, 2, 2.45);
    const tillerMesh = makeMesh('crossbow_tiller_body', tillerGeo, matWood);
    tillerMesh.position.set(0, L.tillerCenterY, L.barrelLen * 0.5 - 0.01 * S);
    tillerGroup.add(tillerMesh);
    tillerGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.tillerW * 0.94, 0.026 * S, L.barrelLen * 0.96, 0.018 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' }
    ));
    const railMesh = makeMesh('crossbow_flight_rail', railGeo, matSteel);
    railMesh.position.set(0, L.railTopY + 0.004 * S, L.barrelLen * 0.50);
    tillerGroup.add(railMesh);
    railGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.02 * S, 0.048 * S], [L.barrelLen * 0.78, 0.048 * S],
        [L.barrelLen * 0.84, 0.078 * S], [L.barrelLen * 0.78, 0.126 * S],
        [0.04 * S, 0.126 * S], [-0.01 * S, 0.094 * S]
    ], 0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const cheekL = makeMesh('crossbow_cheek_armor_l', cheekGeo, matIron);
    cheekL.position.set(L.tillerW * 0.50, 0, 0);
    tillerGroup.add(cheekL);
    const cheekR = makeMesh('crossbow_cheek_armor_r', cheekGeo, matIron);
    cheekR.position.set(-L.tillerW * 0.50, 0, 0);
    tillerGroup.add(cheekR);
    cheekGeo.dispose();

    const crestMat = makeCanvasDecal('mat_xbow_rune_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.08, h * 0.5);
        ctx2d.lineTo(w * 0.24, h * 0.14);
        ctx2d.lineTo(w * 0.76, h * 0.14);
        ctx2d.lineTo(w * 0.92, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.86);
        ctx2d.lineTo(w * 0.24, h * 0.86);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.22);
        ctx2d.lineTo(w * 0.66, h * 0.50);
        ctx2d.lineTo(w * 0.50, h * 0.78);
        ctx2d.lineTo(w * 0.34, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.steel;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.26, h * 0.50);
        ctx2d.lineTo(w * 0.34, h * 0.50);
        ctx2d.moveTo(w * 0.66, h * 0.50);
        ctx2d.lineTo(w * 0.74, h * 0.50);
        ctx2d.stroke();
    }, { width: 512, height: 256, roughness: 0.28, metalness: 0.32, transparent: true });
    mountSurfaceDecal('crossbow_crest_l', cheekL, crestMat, [0.16 * S, 0.064 * S], { face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0.02 * S, 0], parent: animGroup });
    mountSurfaceDecal('crossbow_crest_r', cheekR, crestMat, [0.16 * S, 0.064 * S], { face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [-0.02 * S, 0], parent: animGroup });

    for (const [idx, bz] of [L.barrelLen * 0.22, L.barrelLen * 0.68].entries()) {
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tillerW * 1.26, L.tillerH * 1.06, 0.036 * S, 0.008 * S, 2, 2.5));
        const band = makeMesh(`crossbow_tiller_band_${idx}`, bandGeo, matBrass);
        band.position.set(0, L.tillerCenterY - 0.004 * S, bz);
        tillerGroup.add(band);
        bandGeo.dispose();
    }

    const foreGuardGeo = makeRoundedBox(L.tillerW * 0.88, 0.056 * S, 0.21 * S, 0.016 * S, 2, 2.45);
    const foreGuard = makeMesh('crossbow_forend_guard', foreGuardGeo, matWood);
    foreGuard.position.set(0, L.foreGripY + 0.012 * S, L.foreGripZ);
    tillerGroup.add(foreGuard);
    foreGuardGeo.dispose();

    const foreWrapGeo = makeRoundedBox(L.tillerW * 0.96, 0.044 * S, 0.145 * S, 0.014 * S, 2, 2.35);
    const foreWrap = makeMesh('crossbow_forend_leather', foreWrapGeo, matLeather);
    foreWrap.position.set(0, L.foreGripY + 0.008 * S, L.foreGripZ);
    tillerGroup.add(foreWrap);
    foreWrapGeo.dispose();
    animGroup.add(tillerGroup);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    corePivot.add(makeMesh('crossbow_forge_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const coreRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCore * 1.08, -0.010 * S], [L.rCore * 1.38, -0.008 * S],
        [L.rCore * 1.38, 0.008 * S], [L.rCore * 1.08, 0.010 * S], [L.rCore * 1.08, -0.010 * S]
    ], 12));
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`core_bezel_${sx > 0 ? 'l' : 'r'}`, coreRingGeo, matBrass);
        bezel.position.set(sx * (L.tillerW * 0.56), L.coreY, L.coreZ);
        bezel.rotation.z = sx * -Math.PI * 0.5;
        animGroup.add(bezel);
    }
    coreRingGeo.dispose();

    const prodGroup = markNamedPart(makeGroup('crossbow_prod_assembly'));
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.prodZ - L.yokeD * 0.52, L.prodY - L.yokeH * 0.52],
        [L.prodZ + L.yokeD * 0.44, L.prodY - L.yokeH * 0.42],
        [L.prodZ + L.yokeD * 0.54, L.prodY + L.yokeH * 0.16],
        [L.prodZ + L.yokeD * 0.22, L.prodY + L.yokeH * 0.42],
        [L.prodZ - L.yokeD * 0.52, L.prodY + L.yokeH * 0.42]
    ], L.yokeW, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    prodGroup.add(makeMesh('crossbow_prod_yoke', yokeGeo, matIron));
    yokeGeo.dispose();

    for (const [tag, dy] of [['top', L.yokeH * 0.36], ['bot', -L.yokeH * 0.44]]) {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeW * 1.12, 0.022 * S, L.yokeD * 0.86, 0.008 * S, 2, 2.5));
        const cap = makeMesh(`crossbow_yoke_cap_${tag}`, capGeo, matBrass);
        cap.position.set(0, L.prodY + dy, L.prodZ - 0.006 * S);
        prodGroup.add(cap);
        capGeo.dispose();
    }

    const camGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S], [L.rCam, -0.014 * S], [L.rCam, -0.006 * S],
        [L.rCam * 0.72, -0.004 * S], [L.rCam * 0.72, 0.004 * S],
        [L.rCam, 0.006 * S], [L.rCam, 0.014 * S], [0, 0.014 * S]
    ], 14));
    const camAxleGeo = makeLatheProfile([
        [0, -0.024 * S], [0.012 * S, -0.024 * S], [0.012 * S, 0.024 * S], [0, 0.024 * S]
    ], 10);

    const nockZ = L.carriageZ - 0.012 * S;
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const tipX = sx * L.prodHalfSpan;
        const tipZ = L.prodZ - 0.185 * S;
        const tipY = L.prodY + 0.044 * S;

        const limbPts = [
            [sx * 0.045 * S, L.prodY, L.prodZ],
            [sx * (L.prodHalfSpan * 0.36), L.prodY + 0.012 * S, L.prodZ - 0.018 * S],
            [sx * (L.prodHalfSpan * 0.72), L.prodY + 0.028 * S, L.prodZ - 0.082 * S],
            [tipX, tipY, tipZ]
        ];
        const limbGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            limbPts, [0.032 * S, 0.028 * S, 0.022 * S, 0.016 * S], 18, 8,
            { profile: 'rect', aspect: 1.55, normalHint: [0, 1, 0] }
        ), 0.14);
        prodGroup.add(makeMesh(`crossbow_limb_main_${side}`, limbGeo, matSteel));
        limbGeo.dispose();

        const leafPts = [
            [sx * 0.055 * S, L.prodY - 0.006 * S, L.prodZ - 0.024 * S],
            [sx * (L.prodHalfSpan * 0.32), L.prodY + 0.004 * S, L.prodZ - 0.042 * S],
            [sx * (L.prodHalfSpan * 0.56), L.prodY + 0.016 * S, L.prodZ - 0.088 * S]
        ];
        const leafGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            leafPts, [0.022 * S, 0.018 * S, 0.012 * S], 12, 8,
            { profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0] }
        ), 0.12);
        prodGroup.add(makeMesh(`crossbow_limb_leaf_${side}`, leafGeo, matIron));
        leafGeo.dispose();

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.072 * S, 0.068 * S, 0.008 * S, 2, 2.5));
        const clampMesh = makeMesh(`crossbow_limb_clamp_${side}`, clampGeo, matBrass);
        clampMesh.position.set(sx * (L.yokeW * 0.54), L.prodY + 0.004 * S, L.prodZ - 0.010 * S);
        prodGroup.add(clampMesh);
        clampGeo.dispose();

        const cam = makeMesh(`crossbow_cam_${side}`, camGeo, matBrass);
        cam.position.set(tipX, tipY, tipZ);
        prodGroup.add(cam);
        const axle = makeMesh(`crossbow_cam_axle_${side}`, camAxleGeo, matIron);
        axle.position.set(tipX, tipY, tipZ);
        prodGroup.add(axle);

        const strGeo = makeTaperedTube([
            [tipX, tipY, tipZ - L.rCam * 0.55],
            [sx * L.prodHalfSpan * 0.45, (tipY + L.boltAxisY) * 0.5, (tipZ + nockZ) * 0.5],
            [0, L.boltAxisY, nockZ]
        ], 0.0055 * S, 10, 6, { profile: 'round' });
        prodGroup.add(makeMesh(`crossbow_bowstring_${side}`, strGeo, matString));
        strGeo.dispose();

        for (const dz of [-0.036 * S, 0.028 * S]) {
            const riv = makeMesh(`yoke_rivet_${side}_${dz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
            riv.position.set(sx * (L.yokeW * 0.54), L.prodY + L.yokeH * 0.40, L.prodZ + dz);
            prodGroup.add(riv);
        }
    }
    camGeo.dispose();
    camAxleGeo.dispose();
    rivetGeo.dispose();

    const stirrupBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.042 * S, 0.056 * S, 0.008 * S, 2, 2.5));
    const stirrupBracket = makeMesh('crossbow_stirrup_mount', stirrupBracketGeo, matBrass);
    stirrupBracket.position.set(0, L.stirrupY + 0.022 * S, L.prodZ + L.yokeD * 0.36);
    prodGroup.add(stirrupBracket);
    stirrupBracketGeo.dispose();

    const stirrupGeo = makeTaperedTube([
        [-0.024 * S, L.stirrupY + 0.018 * S, L.prodZ + L.yokeD * 0.34],
        [-0.072 * S, L.stirrupY - 0.012 * S, L.barrelLen + 0.012 * S],
        [-0.054 * S, L.stirrupY - 0.022 * S, L.barrelLen + 0.058 * S],
        [0, L.stirrupY - 0.026 * S, L.barrelLen + 0.068 * S],
        [0.054 * S, L.stirrupY - 0.022 * S, L.barrelLen + 0.058 * S],
        [0.072 * S, L.stirrupY - 0.012 * S, L.barrelLen + 0.012 * S],
        [0.024 * S, L.stirrupY + 0.018 * S, L.prodZ + L.yokeD * 0.34]
    ], 0.0105 * S, 24, 8, { profile: 'round' });
    prodGroup.add(makeMesh('crossbow_foot_stirrup', stirrupGeo, matIron));
    stirrupGeo.dispose();
    animGroup.add(prodGroup);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.boltAxisY, L.carriageZ], {
        role: 'draw_carriage', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawStroke, 0] }, defaultOpenRatio: 0
    }));

    const carriageGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tillerW * 0.72, 0.028 * S, 0.058 * S, 0.006 * S, 2, 2.5));
    const carriageMesh = makeMesh('crossbow_draw_carriage', carriageGeo, matBrass);
    carriageMesh.position.set(0, -0.008 * S, -0.006 * S);
    recoilPivot.add(carriageMesh);
    carriageGeo.dispose();

    const nutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [0.018 * S, -0.016 * S], [0.018 * S, 0.016 * S], [0, 0.016 * S]
    ], 12));
    const rollingNut = makeMesh('crossbow_rolling_nut', nutGeo, matSteel);
    rollingNut.position.set(0, 0.004 * S, -0.014 * S);
    rollingNut.rotation.z = Math.PI * 0.5;
    recoilPivot.add(rollingNut);
    nutGeo.dispose();

    const boltLen = L.barrelLen - L.carriageZ - 0.085 * S;
    const shaftGeo = makeLatheProfile([
        [0, 0], [L.rBolt * 0.95, 0.008 * S], [L.rBolt, boltLen], [0, boltLen + 0.006 * S]
    ], 10);
    const boltShaft = makeMesh('crossbow_bolt_shaft', shaftGeo, matIron);
    boltShaft.rotation.x = Math.PI * 0.5;
    recoilPivot.add(boltShaft);
    shaftGeo.dispose();

    const boltCollarGeo = makeLatheProfile([
        [0, 0], [L.rBolt * 1.48, 0.004 * S], [L.rBolt * 1.48, 0.024 * S], [0, 0.028 * S]
    ], 10);
    const boltCollar = makeMesh('crossbow_bolt_collar', boltCollarGeo, matBrass);
    boltCollar.position.set(0, 0, boltLen - 0.012 * S);
    boltCollar.rotation.x = Math.PI * 0.5;
    recoilPivot.add(boltCollar);
    boltCollarGeo.dispose();

    const broadheadGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.088 * S, 0.026 * S, 0.044 * S, 0.014 * S, 0.65), 0.16);
    const broadhead = makeMesh('crossbow_bolt_broadhead', broadheadGeo, matSteel);
    broadhead.position.set(0, 0, boltLen + 0.008 * S);
    broadhead.rotation.set(Math.PI * 0.5, 0, Math.PI * 0.5);
    recoilPivot.add(broadhead);
    broadheadGeo.dispose();

    const vaneGeo = makeBeveledExtrude([
        [0.012 * S, 0.004 * S], [0.088 * S, 0.004 * S],
        [0.068 * S, 0.024 * S], [0.016 * S, 0.022 * S]
    ], 0.004 * S, 0.0015 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 });
    for (const [vIdx, ang] of [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3].entries()) {
        const vane = makeMesh(`crossbow_bolt_vane_${vIdx}`, vaneGeo, matBrass);
        vane.rotation.z = ang;
        recoilPivot.add(vane);
    }
    vaneGeo.dispose();

    if (hasIronSightAndCrank) {
        const sightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.022 * S, 0], [0.022 * S, 0], [0.028 * S, 0.044 * S],
            [0.014 * S, 0.044 * S], [0.012 * S, 0.018 * S], [-0.012 * S, 0.018 * S],
            [-0.014 * S, 0.044 * S], [-0.028 * S, 0.044 * S]
        ], 0.018 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }));
        const rearSight = makeMesh('crossbow_rear_sight', sightGeo, matBrass);
        rearSight.position.set(0, L.railTopY + 0.014 * S, -0.018 * S);
        animGroup.add(rearSight);
        sightGeo.dispose();

        const crankAxle = makeStrutBetween(
            'crossbow_crank_axle', [-L.stockW * 0.55, L.crankY, L.crankZ],
            [L.stockW * 0.55 + 0.036 * S, L.crankY, L.crankZ], 0.011 * S, matIron, { parent: animGroup }
        );
        markNamedPart(crankAxle);

        const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [L.stockW * 0.55 + 0.026 * S, L.crankY, L.crankZ], {
            role: 'crank_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const gearPts = makeCogPoints(10, L.rCrank, L.rCrank * 0.74, 0.45);
        const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts, 0.016 * S, 0.003 * S, { axis: 'x', bevelSegments: 2 }), 0.14);
        crankPivot.add(makeMesh('crossbow_windlass_gear', gearGeo, matBrass));
        gearGeo.dispose();

        const crankBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.rCrank * 2.15, 0.020 * S, 0.005 * S, 2, 2.5));
        const crankBar = makeMesh('crossbow_windlass_bar', crankBarGeo, matIron);
        crankBar.position.set(0.014 * S, 0, 0);
        crankPivot.add(crankBar);
        crankBarGeo.dispose();

        const handleGeo = makeLatheProfile([
            [0, 0], [0.011 * S, 0.005 * S], [0.013 * S, 0.028 * S], [0.010 * S, 0.052 * S], [0, 0.056 * S]
        ], 10);
        for (const sy of [-1, 1]) {
            const handle = makeMesh(`crossbow_crank_knob_${sy > 0 ? 't' : 'b'}`, handleGeo, matWood);
            handle.position.set(0.018 * S, sy * L.rCrank * 0.88, 0);
            handle.rotation.z = -Math.PI * 0.5;
            crankPivot.add(handle);
        }
        handleGeo.dispose();

        const quiverGroup = markNamedPart(makeGroup('crossbow_side_quiver'));
        const qBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.064 * S, 0.145 * S, 0.008 * S, 2, 2.5));
        const qBracket = makeMesh('crossbow_quiver_bracket', qBracketGeo, matLeather);
        qBracket.position.set(-L.tillerW * 0.68, L.tillerCenterY - 0.018 * S, L.barrelLen * 0.46);
        quiverGroup.add(qBracket);
        qBracketGeo.dispose();

        const spareShaftGeo = makeLatheProfile([[0, 0], [L.rBolt * 0.85, 0.006 * S], [L.rBolt * 0.85, 0.28 * S], [0, 0.286 * S]], 8);
        const spareHeadGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.058 * S, 0.018 * S, 0.030 * S, 0.010 * S, 0.65), 0.14);
        for (const [bIdx, dy] of [-0.016 * S, 0.016 * S].entries()) {
            const spShaft = makeMesh(`crossbow_spare_bolt_${bIdx}`, spareShaftGeo, matIron);
            spShaft.position.set(-L.tillerW * 0.78, L.tillerCenterY - 0.018 * S + dy, L.barrelLen * 0.30);
            spShaft.rotation.x = Math.PI * 0.5;
            quiverGroup.add(spShaft);
            const spHead = makeMesh(`crossbow_spare_head_${bIdx}`, spareHeadGeo, matSteel);
            spHead.position.set(-L.tillerW * 0.78, L.tillerCenterY - 0.018 * S + dy, L.barrelLen * 0.30 + 0.28 * S);
            spHead.rotation.set(Math.PI * 0.5, 0, Math.PI * 0.5);
            quiverGroup.add(spHead);
        }
        spareShaftGeo.dispose();
        spareHeadGeo.dispose();
        animGroup.add(quiverGroup);
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.foreGripY, L.foreGripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.boltAxisY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY + 0.018 * S, 0.08 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([gripGroup, stockGroup, tillerGroup], { name: 'col_crossbow_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(prodGroup, { name: 'col_crossbow_prod', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
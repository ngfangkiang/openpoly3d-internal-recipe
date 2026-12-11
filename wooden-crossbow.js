// Asset: wooden_crossbow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (ranged_firearm / crossbow) | Rig: handheld_showcase
// Pivot: grip-center [0,0,0] | Muzzle: +Z | Recoil Slide: -Z prismatic_slide

export const meta = {
    id: 'wooden_crossbow',
    name: 'Wooden Crossbow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'recoil_slide', 'loaded_bolt'],
    sceneTags: ['weapon', 'crossbow', 'ranged', 'wood', 'ranger', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'oak', options: ['oak', 'walnut', 'ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        prodSpan: { type: 'number', group: 'proportion', default: 0.64, min: 0.50, max: 0.80, step: 0.06 },
        stockLength: { type: 'number', group: 'proportion', default: 0.68, min: 0.56, max: 0.80, step: 0.06 },
        hasStirrupAndQuiver: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ranger Oak Crossbow',
            values: { woodFinish: 'oak', accentColor: '', prodSpan: 0.64, stockLength: 0.68, hasStirrupAndQuiver: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Hand Crossbow',
            values: { woodFinish: 'ash', accentColor: '', prodSpan: 0.50, stockLength: 0.56, hasStirrupAndQuiver: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Siege Arbalest',
            values: { woodFinish: 'walnut', accentColor: '', prodSpan: 0.80, stockLength: 0.80, hasStirrupAndQuiver: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Hunter',
            values: { woodFinish: 'walnut', accentColor: '#00E5FF', prodSpan: 0.68, stockLength: 0.72, hasStirrupAndQuiver: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Light Skirmisher',
            values: { woodFinish: 'oak', accentColor: '#FF9E2C', prodSpan: 0.74, stockLength: 0.62, hasStirrupAndQuiver: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['iron_tipped_bolt', 'ranger_leather_quiver', 'golden_vinyl_ranger', 'wooden_target_dummy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeDiamondBlade,
        makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['oak', 'walnut', 'ash'], 'oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const prodSpan = clamp(options.prodSpan, 0.50, 0.80, 0.64);
    const stockLength = clamp(options.stockLength, 0.56, 0.80, 0.68);
    const hasStirrupAndQuiver = options.hasStirrupAndQuiver !== undefined ? Boolean(options.hasStirrupAndQuiver) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, prodSpan, stockLength, hasStirrupAndQuiver, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare', hostRoleTrack: 'ranger_assassin'
    });

    const PALETTES = {
        oak: { wood: '#9C6B3F', woodDark: '#6E4726', leather: '#5A3A22', iron: '#3A414A', brass: '#D4A24C', fletch: '#C93B4B', glow: '#FF9E2C' },
        walnut: { wood: '#6E4726', woodDark: '#472C17', leather: '#3F281A', iron: '#343A42', brass: '#C89B4B', fletch: '#3B8C5A', glow: '#00E5FF' },
        ash: { wood: '#B99262', woodDark: '#86633D', leather: '#634329', iron: '#49525E', brass: '#DCAD58', fletch: '#2F6FD6', glow: '#FF9E2C' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const stockLen = stockLength * S;
    const zButt = -stockLen * 0.44;
    const zNose = stockLen * 0.56;
    const zProd = zNose - 0.052 * S;
    const zLatch = 0.045 * S;
    const trackY = 0.116 * S;
    const prodY = 0.088 * S;
    const prodHalfSpan = prodSpan * 0.5 * S;
    const limbSweepZ = Math.min(0.16 * S, prodHalfSpan * 0.46);
    const boltShaftLen = (zNose - zLatch) + 0.052 * S;
    const broadheadLen = 0.068 * S;
    const muzzleZ = zLatch + boltShaftLen + broadheadLen + 0.012 * S;

    const L = strictLayout({
        S,
        stockLen,
        stockW: 0.058 * S,
        zButt,
        zNose,
        zProd,
        zLatch,
        trackY,
        prodY,
        prodHalfSpan,
        limbSweepZ,
        zTip: zProd - limbSweepZ,
        rGrip: 0.024 * S,
        gripLen: 0.135 * S,
        rBolt: 0.0095 * S,
        boltShaftLen,
        broadheadLen,
        muzzleZ,
        drawStroke: 0.055 * S,
        rString: 0.0042 * S,
        rRivet: 0.0085 * S,
        forendZ: zLatch + (zProd - zLatch) * 0.52,
        forendY: 0.046 * S,
        hasStirrupAndQuiver
    });

    const matWood = makeMat('mat_cb_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_cb_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.04, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matLeather = makeMat('mat_cb_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matIron = makeMat('mat_cb_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_cb_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_cb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.90
    });
    const matString = makeMat('mat_cb_string', 'cloth_accent', {
        color: '#E2C285', roughness: 0.88, metalness: 0.02, microKind: 'cloth'
    });
    const matFletch = makeMat('mat_cb_fletch', 'cloth_accent', {
        color: pal.fletch, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_cb_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cb_wood) matByName.mat_cb_wood.color.set(p.wood);
        if (matByName.mat_cb_wood_dark) matByName.mat_cb_wood_dark.color.set(p.woodDark);
        if (matByName.mat_cb_leather) matByName.mat_cb_leather.color.set(p.leather);
        if (matByName.mat_cb_iron) matByName.mat_cb_iron.color.set(p.iron);
        if (matByName.mat_cb_brass) matByName.mat_cb_brass.color.set(p.brass);
        if (matByName.mat_cb_fletch) matByName.mat_cb_fletch.color.set(p.fletch);
        if (matByName.mat_cb_gem) {
            matByName.mat_cb_gem.color.set(g);
            setDayEmissive(matByName.mat_cb_gem, g, 0.28);
            setNightEmissive(matByName.mat_cb_gem, g, 1.45);
        }
    });

    // 1. Primary Wooden Tiller & Curved Buttstock (axis: 'x' maps 2D (z, y) -> 3D (x, y, z))
    const stockPts = [
        [L.zButt, -0.028 * S],
        [L.zButt + 0.015 * S, 0.088 * S],
        [L.zButt + 0.115 * S, 0.108 * S],
        [-0.035 * S, 0.112 * S],
        [0.020 * S, L.trackY],
        [L.zNose, L.trackY],
        [L.zNose + 0.012 * S, 0.092 * S],
        [L.zNose - 0.008 * S, 0.056 * S],
        [0.140 * S, 0.052 * S],
        [0.035 * S, 0.044 * S],
        [-0.020 * S, 0.048 * S],
        [-0.075 * S, 0.032 * S],
        [L.zButt + 0.070 * S, -0.014 * S]
    ];
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stockPts, L.stockW, 0.009 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.08);
    const stockMesh = markNamedPart(makeMesh('crossbow_stock', stockGeo, matWood));
    animGroup.add(stockMesh);
    stockGeo.dispose();

    // Sculpted cheek rest bolster & brass buttplate
    const cheekGeo = makeRoundedBox(L.stockW * 1.16, 0.038 * S, 0.125 * S, 0.010 * S, 2, 2.45);
    const cheekMesh = makeMesh('crossbow_cheek_rest', cheekGeo, matWoodDark);
    cheekMesh.position.set(0, 0.082 * S, L.zButt + 0.095 * S);
    cheekMesh.rotation.x = 0.08;
    animGroup.add(cheekMesh);
    cheekGeo.dispose();

    const buttPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stockW * 1.12, 0.126 * S, 0.022 * S, 0.008 * S, 2, 2.5));
    const buttPlate = markNamedPart(makeMesh('crossbow_buttplate', buttPlateGeo, matBrass));
    buttPlate.position.set(0, 0.030 * S, L.zButt - 0.006 * S);
    buttPlate.rotation.x = -0.11;
    animGroup.add(buttPlate);
    buttPlateGeo.dispose();

    // Recessed top bolt flight rail + brass guide rails
    const railLen = (L.zNose - 0.015 * S);
    const railGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.stockW * 0.78, 0.018 * S, railLen, 0.011 * S, 0.011 * S, 0.003 * S, { upAxis: '+y' }), 0.10);
    const railMesh = markNamedPart(makeMesh('crossbow_bolt_rail', railGeo, matWoodDark));
    railMesh.position.set(0, L.trackY + 0.004 * S, 0.015 * S + railLen * 0.5);
    animGroup.add(railMesh);
    railGeo.dispose();

    const guideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, 0.010 * S, railLen * 0.94, 0.003 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const guide = makeMesh(`crossbow_rail_trim_${sx > 0 ? 'l' : 'r'}`, guideGeo, matBrass);
        guide.position.set(sx * (L.stockW * 0.36), L.trackY + 0.012 * S, 0.015 * S + railLen * 0.5);
        animGroup.add(guide);
    }
    guideGeo.dispose();

    // 256px Ranger Crest Decal on buttstock outer cheek (+X)
    const crestMat = makeCanvasDecal('mat_cb_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.64, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.36, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.fletch;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.12, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.35, clipCircle: true });
    mountSurfaceDecal('crossbow_stock_crest', cheekMesh, crestMat, [0.044 * S, 0.044 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 2. Ergonomic Pistol Grip strictly centered at [0, 0, 0] + Spiral Leather Wrap + Forend Grip
    const gripGroup = markNamedPart(new THREE.Group());
    gripGroup.name = 'crossbow_grip_assembly';
    gripGroup.rotation.x = -0.22;
    animGroup.add(gripGroup);

    const gripCoreGeo = makeLatheProfile([
        [0, -L.gripLen * 0.52], [L.rGrip * 1.05, -L.gripLen * 0.48],
        [L.rGrip * 1.15, -L.gripLen * 0.12], [L.rGrip * 0.96, L.gripLen * 0.25],
        [L.rGrip * 1.12, L.gripLen * 0.54], [0, L.gripLen * 0.56]
    ], 12, [0.88, 1.0, 1.16]);
    gripGroup.add(makeMesh('crossbow_grip_core', gripCoreGeo, matWoodDark));
    gripCoreGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.08, -L.gripLen * 0.42, L.gripLen * 0.38, {
        turns: 4.5, thickness: 0.005 * S, width: 0.015 * S, profile: 'strap'
    });
    wrapGeo.scale(0.90, 1.0, 1.16);
    gripGroup.add(makeMesh('crossbow_grip_wrap', wrapGeo, matLeather));
    wrapGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [L.rGrip * 1.28, -0.012 * S], [L.rGrip * 1.32, 0.006 * S], [L.rGrip * 1.05, 0.016 * S], [0, 0.018 * S]
    ], 12, [0.92, 1.0, 1.18]));
    const gripPommel = makeMesh('crossbow_grip_pommel', pommelGeo, matBrass);
    gripPommel.position.set(0, -L.gripLen * 0.52, 0);
    gripGroup.add(gripPommel);
    pommelGeo.dispose();

    const gripCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stockW * 0.92, 0.022 * S, 0.068 * S, 0.007 * S, 2, 2.5));
    const gripCollar = makeMesh('crossbow_grip_collar', gripCollarGeo, matBrass);
    gripCollar.position.set(0, 0.046 * S, -0.006 * S);
    animGroup.add(gripCollar);
    gripCollarGeo.dispose();

    // Forend leather grip wrap & brass bands (offhand grip zone)
    const forendWrapGeo = makeRoundedBox(L.stockW * 1.14, 0.056 * S, 0.115 * S, 0.012 * S, 2, 2.5);
    const forendWrap = markNamedPart(makeMesh('crossbow_forend_wrap', forendWrapGeo, matLeather));
    forendWrap.position.set(0, 0.072 * S, L.forendZ);
    animGroup.add(forendWrap);
    forendWrapGeo.dispose();

    const forendBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stockW * 1.22, 0.062 * S, 0.016 * S, 0.005 * S, 2, 2.4));
    for (const dz of [-0.056 * S, 0.056 * S]) {
        const band = makeMesh(`crossbow_forend_band_${dz < 0 ? 'b' : 'f'}`, forendBandGeo, matBrass);
        band.position.set(0, 0.072 * S, L.forendZ + dz);
        animGroup.add(band);
    }
    forendBandGeo.dispose();

    // 3. Iron Lockbox Side Plates, Trigger Guard & Articulated Trigger Pivot
    const lockGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.014 * S, 0.052 * S, 0.135 * S, 0.009 * S, 0.005 * S, 0.003 * S, { upAxis: '+x' }), 0.12);
    const lockGeoR = bakeConvexEdgeHighlight(makeRecessedPanel(0.014 * S, 0.052 * S, 0.135 * S, 0.009 * S, 0.005 * S, 0.003 * S, { upAxis: '-x' }), 0.12);
    const lockL = markNamedPart(makeMesh('crossbow_lockplate_l', lockGeo, matIron));
    lockL.position.set(L.stockW * 0.50, 0.078 * S, 0.055 * S);
    animGroup.add(lockL);
    const lockR = markNamedPart(makeMesh('crossbow_lockplate_r', lockGeoR, matIron));
    lockR.position.set(-L.stockW * 0.50, 0.078 * S, 0.055 * S);
    animGroup.add(lockR);
    lockGeo.dispose();
    lockGeoR.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const dz of [-0.044 * S, 0.044 * S]) {
            const riv = makeMesh(`lock_rivet_${sx > 0 ? 'l' : 'r'}_${dz < 0 ? 'b' : 'f'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.stockW * 0.56), 0.078 * S, 0.055 * S + dz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const guardPts = [
        [0, 0.048 * S, 0.018 * S],
        [0, 0.002 * S, 0.032 * S],
        [0, -0.010 * S, 0.068 * S],
        [0, 0.008 * S, 0.104 * S],
        [0, 0.052 * S, 0.114 * S]
    ];
    const trigGuardGeo = bakeConvexEdgeHighlight(makeTaperedTube(guardPts, 0.0075 * S, 12, 8, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] }), 0.10);
    animGroup.add(markNamedPart(makeMesh('crossbow_trigger_guard', trigGuardGeo, matIron)));
    trigGuardGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, 0.048 * S, 0.066 * S], {
        role: 'trigger', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    }));
    const trigPts = [[0, 0, 0], [0, -0.022 * S, -0.005 * S], [0, -0.042 * S, 0.008 * S]];
    const trigGeo = bakeConvexEdgeHighlight(makeTaperedTube(trigPts, [0.006 * S, 0.0055 * S, 0.004 * S], 8, 6, { profile: 'rect', aspect: 0.6, normalHint: [1, 0, 0] }), 0.10);
    triggerPivot.add(makeMesh('crossbow_trigger_lever', trigGeo, matBrass));
    trigGeo.dispose();

    // 4. Rear Brass Sight Arch & Focal Aiming Jewel (core_pivot)
    const sightPts = [
        [-0.028 * S, 0, 0], [-0.026 * S, 0.032 * S, 0], [0, 0.044 * S, 0], [0.026 * S, 0.032 * S, 0], [0.028 * S, 0, 0]
    ];
    const sightArchGeo = bakeConvexEdgeHighlight(makeTaperedTube(sightPts, 0.0065 * S, 12, 8, { profile: 'rect', aspect: 0.75, normalHint: [0, 0, 1] }), 0.12);
    const sightArch = markNamedPart(makeMesh('crossbow_rear_sight', sightArchGeo, matBrass));
    sightArch.position.set(0, L.trackY + 0.006 * S, -0.015 * S);
    animGroup.add(sightArch);
    sightArchGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.trackY + 0.038 * S, -0.015 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
    corePivot.add(makeMesh('crossbow_sight_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 5. Forged Front Prod Collar, Recurve Bow Limbs, Horn Nocks & Taut Bowstring
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stockW * 1.48, 0.082 * S, 0.076 * S, 0.012 * S, 2, 2.55), 0.12);
    const prodCollar = markNamedPart(makeMesh('crossbow_prod_collar', collarGeo, matIron));
    prodCollar.position.set(0, L.prodY, L.zProd);
    animGroup.add(prodCollar);
    collarGeo.dispose();

    const prodStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stockW * 1.56, 0.024 * S, 0.084 * S, 0.006 * S, 2, 2.45));
    const prodStrap = makeMesh('crossbow_prod_bridle', prodStrapGeo, matBrass);
    prodStrap.position.set(0, L.prodY, L.zProd);
    animGroup.add(prodStrap);
    prodStrapGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.034 * S, 0.006 * S, 2, 2.45));
    const nockGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S], [0.015 * S, -0.008 * S], [0.017 * S, 0.012 * S], [0.010 * S, 0.026 * S], [0, 0.032 * S]
    ], 10));

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const limbPts = [
            [0, L.prodY, L.zProd],
            [sx * (L.prodHalfSpan * 0.28), L.prodY + 0.004 * S, L.zProd - L.limbSweepZ * 0.14],
            [sx * (L.prodHalfSpan * 0.62), L.prodY + 0.010 * S, L.zProd - L.limbSweepZ * 0.56],
            [sx * (L.prodHalfSpan * 0.88), L.prodY + 0.016 * S, L.zProd - L.limbSweepZ * 0.94],
            [sx * L.prodHalfSpan, L.prodY + 0.022 * S, L.zTip + 0.012 * S]
        ];
        const limbGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            limbPts,
            [0.024 * S, 0.022 * S, 0.018 * S, 0.014 * S, 0.011 * S],
            14, 8, { profile: 'd_trim', aspect: 1.45, normalHint: [0, 1, 0] }
        ), 0.10);
        animGroup.add(markNamedPart(makeMesh(`crossbow_limb_${tag}`, limbGeo, matWoodDark)));
        limbGeo.dispose();

        // Iron reinforcement band on mid-limb
        const band = makeMesh(`crossbow_limb_band_${tag}`, bandGeo, matIron);
        band.position.set(sx * (L.prodHalfSpan * 0.44), L.prodY + 0.007 * S, L.zProd - L.limbSweepZ * 0.34);
        band.rotation.y = sx * 0.34;
        animGroup.add(band);

        // Brass horn nock tip
        const nock = makeMesh(`crossbow_nock_${tag}`, nockGeo, matBrass);
        nock.position.set(sx * L.prodHalfSpan, L.prodY + 0.022 * S, L.zTip + 0.012 * S);
        nock.rotation.z = -sx * Math.PI * 0.44;
        nock.rotation.y = sx * 0.30;
        animGroup.add(nock);

        // Taut hemp bowstring stretching from nock tip back to string latch
        const strPts = [
            [sx * (L.prodHalfSpan - 0.004 * S), L.prodY + 0.022 * S, L.zTip + 0.006 * S],
            [sx * (L.prodHalfSpan * 0.50), (L.prodY + L.trackY) * 0.5 + 0.015 * S, (L.zTip + L.zLatch) * 0.5],
            [0, L.trackY + 0.011 * S, L.zLatch]
        ];
        const strGeo = makeTaperedTube(strPts, L.rString, 8, 6, { profile: 'round' });
        animGroup.add(makeMesh(`crossbow_string_${tag}`, strGeo, matString));
        strGeo.dispose();
    }
    bandGeo.dispose();
    nockGeo.dispose();

    // 6. Prismatic Recoil Slide Pivot (-Z) holding Rolling Nut Latch & Loaded Crossbow Bolt
    const recoilSlidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.trackY + 0.011 * S, L.zLatch], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.drawStroke, 0] }
    }));

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.022 * S, 0.026 * S, 0.006 * S, 2, 2.5));
    recoilSlidePivot.add(makeMesh('crossbow_string_latch', latchGeo, matBrass));
    latchGeo.dispose();

    const shaftGeo = makeLatheProfile([
        [0, 0], [L.rBolt * 0.92, 0.006 * S], [L.rBolt, L.boltShaftLen * 0.5], [L.rBolt * 0.96, L.boltShaftLen], [0, L.boltShaftLen + 0.004 * S]
    ], 10);
    shaftGeo.rotateX(Math.PI * 0.5);
    recoilSlidePivot.add(markNamedPart(makeMesh('crossbow_bolt_shaft', shaftGeo, matWood)));
    shaftGeo.dispose();

    const runeCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.010 * S], [L.rBolt * 1.28, -0.008 * S], [L.rBolt * 1.32, 0.008 * S], [0, 0.010 * S]
    ], 10));
    runeCollarGeo.rotateX(Math.PI * 0.5);
    const runeCollar = makeMesh('crossbow_bolt_collar', runeCollarGeo, matGem, false);
    runeCollar.position.set(0, 0, L.boltShaftLen - 0.006 * S);
    recoilSlidePivot.add(runeCollar);
    runeCollarGeo.dispose();

    const headGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.broadheadLen, 0.020 * S, 0.028 * S, 0.014 * S, 0.38), 0.16);
    headGeo.rotateX(Math.PI * 0.5);
    const boltHead = markNamedPart(makeMesh('crossbow_bolt_broadhead', headGeo, matSteel));
    boltHead.position.set(0, 0, L.boltShaftLen);
    recoilSlidePivot.add(boltHead);
    headGeo.dispose();

    const fletchPts = [
        [0.014 * S, 0], [0.072 * S, 0], [0.064 * S, 0.022 * S], [0.022 * S, 0.016 * S]
    ];
    const fletchGeo = makeBeveledExtrude(fletchPts, 0.004 * S, 0.0012 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 });
    for (const sx of [-1, 1]) {
        const vane = makeMesh(`crossbow_bolt_fletch_${sx > 0 ? 'l' : 'r'}`, fletchGeo, matFletch);
        vane.rotation.z = sx * 1.05;
        recoilSlidePivot.add(vane);
    }
    fletchGeo.dispose();

    // 7. Structure Knob: Forged Iron Foot Stirrup (below bore corridor) + Asymmetric Side Quiver + Windlass Peg
    if (L.hasStirrupAndQuiver) {
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.028 * S, 0.036 * S, 0.006 * S, 2, 2.45));
        const bracket = makeMesh('crossbow_stirrup_bracket', bracketGeo, matIron);
        bracket.position.set(0, L.prodY - 0.034 * S, L.zNose - 0.004 * S);
        animGroup.add(bracket);
        bracketGeo.dispose();

        // Foot stirrup hangs strictly below trackY (y <= prodY - 0.03*S) to keep +Z bore corridor 100% clear
        const stirrupPts = [
            [-0.018 * S, L.prodY - 0.036 * S, L.zNose],
            [-0.064 * S, L.prodY - 0.068 * S, L.zNose + 0.044 * S],
            [-0.052 * S, L.prodY - 0.112 * S, L.zNose + 0.072 * S],
            [0, L.prodY - 0.122 * S, L.zNose + 0.080 * S],
            [0.052 * S, L.prodY - 0.112 * S, L.zNose + 0.072 * S],
            [0.064 * S, L.prodY - 0.068 * S, L.zNose + 0.044 * S],
            [0.018 * S, L.prodY - 0.036 * S, L.zNose]
        ];
        const stirrupGeo = bakeConvexEdgeHighlight(makeTaperedTube(stirrupPts, 0.0085 * S, 16, 8, { profile: 'rect', aspect: 0.72, normalHint: [0, 1, 0] }), 0.12);
        animGroup.add(markNamedPart(makeMesh('crossbow_foot_stirrup', stirrupGeo, matIron)));
        stirrupGeo.dispose();

        // Asymmetric left-side (+X) leather bolt quiver holding 2 spare bolts
        const quiverGroup = markNamedPart(new THREE.Group());
        quiverGroup.name = 'crossbow_side_quiver';
        quiverGroup.position.set(L.stockW * 0.64, 0.076 * S, L.forendZ - 0.012 * S);
        quiverGroup.rotation.z = -0.18;
        animGroup.add(quiverGroup);

        const qBodyGeo = makeRoundedBox(0.036 * S, 0.046 * S, 0.132 * S, 0.010 * S, 2, 2.5);
        quiverGroup.add(makeMesh('crossbow_quiver_pouch', qBodyGeo, matLeather));
        qBodyGeo.dispose();

        const qStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.052 * S, 0.016 * S, 0.004 * S, 2, 2.4));
        for (const dz of [-0.042 * S, 0.042 * S]) {
            const qs = makeMesh(`crossbow_quiver_strap_${dz < 0 ? 'b' : 'f'}`, qStrapGeo, matBrass);
            qs.position.set(-0.004 * S, 0, dz);
            quiverGroup.add(qs);
        }
        qStrapGeo.dispose();

        const spareShaftGeo = makeLatheProfile([[0, -0.095 * S], [0.007 * S, -0.090 * S], [0.0075 * S, 0.095 * S], [0, 0.100 * S]], 8);
        spareShaftGeo.rotateX(Math.PI * 0.5);
        const spareTipGeo = bakeConvexEdgeHighlight(makeLatheProfile([[0, 0], [0.011 * S, 0.004 * S], [0, 0.034 * S]], 6));
        spareTipGeo.rotateX(Math.PI * 0.5);
        const spareFletchGeo = makeRoundedBox(0.004 * S, 0.024 * S, 0.034 * S, 0.0015 * S, 1, 2.2);
        for (const [idx, dy] of [-0.010 * S, 0.010 * S].entries()) {
            const spShaft = makeMesh(`crossbow_spare_bolt_${idx}`, spareShaftGeo, matWood);
            spShaft.position.set(0.008 * S, dy, 0.012 * S);
            quiverGroup.add(spShaft);
            const spTip = makeMesh(`crossbow_spare_tip_${idx}`, spareTipGeo, matSteel);
            spTip.position.set(0.008 * S, dy, 0.106 * S);
            quiverGroup.add(spTip);
            const spFletch = makeMesh(`crossbow_spare_fletch_${idx}`, spareFletchGeo, matFletch);
            spFletch.position.set(0.008 * S, dy, -0.076 * S);
            quiverGroup.add(spFletch);
        }
        spareShaftGeo.dispose();
        spareTipGeo.dispose();
        spareFletchGeo.dispose();

        // Right-side (-X) brass winding peg for back-3/4 silhouette detail
        const pegGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.014 * S, 0.002 * S], [0.010 * S, 0.016 * S], [0.015 * S, 0.028 * S], [0, 0.032 * S]
        ], 10));
        pegGeo.rotateZ(Math.PI * 0.5);
        const windPeg = makeMesh('crossbow_windlass_peg', pegGeo, matBrass);
        windPeg.position.set(-L.stockW * 0.52, 0.078 * S, 0.020 * S);
        animGroup.add(windPeg);
        pegGeo.dispose();
    }

    // 8. Standard Ranged Weapon Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.forendY, L.forendZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.trackY + 0.011 * S, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addCollider({
        name: 'col_crossbow_stock',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0.055 * S, (L.zButt + L.muzzleZ) * 0.5],
        halfExtents: [L.stockW * 0.85, 0.105 * S, (L.muzzleZ - L.zButt) * 0.5],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_crossbow_prod',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.prodY + 0.008 * S, (L.zProd + L.zTip) * 0.5],
        halfExtents: [L.prodHalfSpan, 0.042 * S, Math.max(0.05 * S, L.limbSweepZ * 0.55)],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}
// Asset: brass_blunderbuss_barrel | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi brass blunderbuss firearm with flared bell-mouth barrel, flintlock action, and recoil slide.

export const meta = {
    id: 'brass_blunderbuss_barrel',
    name: 'Brass Blunderbuss Barrel',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'flintlock_action', 'recoil_slide'],
    sceneTags: ['weapon', 'firearm', 'blunderbuss', 'pirate', 'brass', 'steampunk', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'polished_brass', options: ['polished_brass', 'aged_bronze', 'gilded_corsair'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.72, step: 0.06 },
        bellFlare: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        hasUnderRamrod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Corsair Brass Blunderbuss', values: { finish: 'polished_brass', accentColor: '', barrelLength: 0.56, bellFlare: 1.0, hasUnderRamrod: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Deck Hand Cannon', values: { finish: 'aged_bronze', accentColor: '', barrelLength: 0.42, bellFlare: 0.75, hasUnderRamrod: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Admiral Bell-Mouth', values: { finish: 'gilded_corsair', accentColor: '', barrelLength: 0.72, bellFlare: 1.35, hasUnderRamrod: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Primed Flintlock', values: { finish: 'gilded_corsair', accentColor: '#FF9E2C', barrelLength: 0.60, bellFlare: 1.15, hasUnderRamrod: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide-Mouth Bronze', values: { finish: 'aged_bronze', accentColor: '#00E5FF', barrelLength: 0.50, bellFlare: 1.35, hasUnderRamrod: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['pirate_cutlass_blade', 'flintlock_dueling_pistol', 'corsair_powder_keg', 'brass_spyglass_relic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeTaperedTube, makeFaceted, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['polished_brass', 'aged_bronze', 'gilded_corsair'], 'polished_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.42, 0.72, 0.56);
    const bellFlare = clamp(options.bellFlare, 0.75, 1.35, 1.0);
    const hasUnderRamrod = options.hasUnderRamrod !== undefined ? Boolean(options.hasUnderRamrod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, barrelLength, bellFlare, hasUnderRamrod, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        polished_brass: { brass: '#D4A24C', brassDark: '#9A6E28', steel: '#4A525E', bore: '#23272E', wood: '#7A4C2A', leather: '#4D301C', flint: '#68707A', ember: '#FF9E2C' },
        aged_bronze: { brass: '#B07B46', brassDark: '#734B26', steel: '#3A414A', bore: '#1E2228', wood: '#5E3B22', leather: '#3B2416', flint: '#5A626C', ember: '#FF6B2C' },
        gilded_corsair: { brass: '#E3B65B', brassDark: '#A8792A', steel: '#586270', bore: '#22262E', wood: '#6A3826', leather: '#5A2A2A', flint: '#76808A', ember: '#FFB833' }
    };
    const pal = PALETTES[finish] || PALETTES.polished_brass;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        barrelLen: barrelLength * S,
        bellFlare,
        hasUnderRamrod,
        breechZ: 0.055 * S,
        barrelY: 0.082 * S,
        rBreech: 0.044 * S,
        rWaist: 0.032 * S,
        rBellOuter: 0.068 * bellFlare * S,
        rBellInner: 0.052 * bellFlare * S,
        stockThickX: 0.058 * S,
        forendEndZ: 0.055 * S + barrelLength * 0.62 * S,
        muzzleZ: 0.055 * S + barrelLength * S,
        recoilStroke: 0.042 * S,
        rMedallion: 0.028 * S
    });

    const matBrass = makeMat('mat_blun_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92 });
    const matBrassDark = makeMat('mat_blun_brass_dark', 'metal_hardware', { color: pal.brassDark, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matSteel = makeMat('mat_blun_steel', 'metal_hardware', { color: pal.steel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matBore = makeMat('mat_blun_bore', 'metal_hardware', { color: pal.bore, roughness: 0.62, metalness: 0.28, hdrMetalness: 0.40 });
    const matWood = makeMat('mat_blun_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matLeather = makeMat('mat_blun_leather', 'secondary_trim', { color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matFlint = makeMat('mat_blun_flint', 'stone_mineral', { color: pal.flint, roughness: 0.86, metalness: 0.02, microKind: 'stone' });
    const matEmber = makeMat('mat_blun_ember', 'emissive_core', {
        color: emberHex, roughness: 0.12, metalness: 0.10,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.28,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.polished_brass;
        const g = rHex(applied.accentColor, p.ember);
        if (matByName.mat_blun_brass) matByName.mat_blun_brass.color.set(p.brass);
        if (matByName.mat_blun_brass_dark) matByName.mat_blun_brass_dark.color.set(p.brassDark);
        if (matByName.mat_blun_steel) matByName.mat_blun_steel.color.set(p.steel);
        if (matByName.mat_blun_wood) matByName.mat_blun_wood.color.set(p.wood);
        if (matByName.mat_blun_leather) matByName.mat_blun_leather.color.set(p.leather);
        if (matByName.mat_blun_ember) {
            matByName.mat_blun_ember.color.set(g);
            setDayEmissive(matByName.mat_blun_ember, g, 0.28);
            setNightEmissive(matByName.mat_blun_ember, g, 1.55);
        }
    });

    // 1. Carved Walnut Stock (Buttstock + Pistol Grip Wrist at [0,0,0] + Forend Cradle)
    const stockPts = [
        [-0.33 * S, -0.145 * S],
        [-0.315 * S, -0.012 * S],
        [-0.17 * S, -0.004 * S],
        [-0.065 * S, 0.018 * S],
        [0.035 * S, 0.056 * S],
        [L.forendEndZ, 0.062 * S],
        [L.forendEndZ + 0.018 * S, 0.022 * S],
        [0.14 * S, 0.008 * S],
        [0.045 * S, -0.022 * S],
        [-0.045 * S, -0.034 * S],
        [-0.16 * S, -0.085 * S],
        [-0.30 * S, -0.155 * S]
    ];
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stockPts, L.stockThickX, 0.013 * S, {
        axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
    }), 0.08);
    const stockMesh = markNamedPart(makeMesh('blunderbuss_wood_stock', stockGeo, matWood));
    animGroup.add(stockMesh);
    stockGeo.dispose();

    // Brass Buttplate & Heel Cap
    const buttPts = [
        [-0.352 * S, -0.148 * S],
        [-0.338 * S, -0.006 * S],
        [-0.275 * S, -0.002 * S],
        [-0.282 * S, -0.020 * S],
        [-0.320 * S, -0.022 * S],
        [-0.330 * S, -0.136 * S],
        [-0.292 * S, -0.158 * S],
        [-0.335 * S, -0.160 * S]
    ];
    const buttGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttPts, L.stockThickX + 0.014 * S, 0.008 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    animGroup.add(markNamedPart(makeMesh('stock_brass_buttplate', buttGeo, matBrass)));
    buttGeo.dispose();

    // Spiral Leather Grip Wrap centered at [0, 0, 0]
    const gripWrapGeo = wrapRibbonOnSurface(0.033 * S, -0.056 * S, 0.052 * S, {
        turns: 3.5, samples: 44, thickness: 0.007 * S, width: 0.022 * S, embed: 0.004 * S, profile: 'strap'
    });
    const gripWrap = markNamedPart(makeMesh('grip_leather_wrap', gripWrapGeo, matLeather));
    gripWrap.rotation.x = Math.PI * 0.5 - 0.32;
    gripWrap.position.set(0, -0.002 * S, -0.006 * S);
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    // Brass Trigger Guard Bow & Iron Trigger
    const tgPts = [
        [-0.015 * S, -0.024 * S],
        [0.012 * S, -0.072 * S],
        [0.095 * S, -0.070 * S],
        [0.145 * S, -0.004 * S],
        [0.124 * S, 0.002 * S],
        [0.086 * S, -0.054 * S],
        [0.022 * S, -0.055 * S],
        [0.002 * S, -0.018 * S]
    ];
    const tgGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tgPts, 0.024 * S, 0.005 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.14);
    animGroup.add(markNamedPart(makeMesh('brass_trigger_guard', tgGeo, matBrass)));
    tgGeo.dispose();

    const trigPts = [
        [0.052 * S, -0.008 * S],
        [0.068 * S, -0.008 * S],
        [0.062 * S, -0.044 * S],
        [0.044 * S, -0.050 * S],
        [0.042 * S, -0.038 * S],
        [0.052 * S, -0.030 * S]
    ];
    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trigPts, 0.010 * S, 0.0025 * S, {
        axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2
    }), 0.12);
    animGroup.add(makeMesh('iron_trigger_blade', trigGeo, matSteel));
    trigGeo.dispose();

    // Forend Brass Nosecap
    const noseCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stockThickX + 0.012 * S, 0.054 * S, 0.040 * S, 0.010 * S, 2, 2.45), 0.14);
    const noseCap = makeMesh('forend_brass_nosecap', noseCapGeo, matBrassDark);
    noseCap.position.set(0, 0.044 * S, L.forendEndZ - 0.006 * S);
    animGroup.add(noseCap);
    noseCapGeo.dispose();

    // 2. Recoil Slide Pivot & Flared Brass Blunderbuss Barrel (+Z muzzle, -Z recoil)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.breechZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        slideAxis: [0, 0, 1], limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));

    // Heavy Octagonal Breech Collar & Tang
    const breechCollarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.012 * S],
        [L.rBreech * 1.12, -0.012 * S],
        [L.rBreech * 1.16, 0.012 * S],
        [L.rBreech * 1.14, L.barrelLen * 0.24],
        [L.rBreech * 0.96, L.barrelLen * 0.27],
        [0, L.barrelLen * 0.27]
    ], 8)), 0.16);
    const breechCollar = markNamedPart(makeMesh('barrel_octagonal_breech', breechCollarGeo, matBrassDark));
    breechCollar.rotation.x = Math.PI * 0.5;
    recoilPivot.add(breechCollar);
    breechCollarGeo.dispose();

    const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, 0.068 * S, 0.005 * S, 2, 2.4), 0.12);
    const tangMesh = makeMesh('barrel_breech_tang', tangGeo, matBrass);
    tangMesh.position.set(0, -0.010 * S, -0.028 * S);
    tangMesh.rotation.x = 0.24;
    recoilPivot.add(tangMesh);
    tangGeo.dispose();

    // Signature Flared Bell-Mouth Brass Blunderbuss Barrel (Watertight Solid with Deep Recessed Bore)
    const bLen = L.barrelLen;
    const barrelProfile = [
        [0, 0],
        [L.rBreech * 0.96, 0],
        [L.rBreech * 1.02, 0.014 * S],
        [L.rBreech * 1.00, bLen * 0.23],
        [L.rBreech * 1.14, bLen * 0.255],
        [L.rBreech * 1.14, bLen * 0.288],
        [L.rWaist * 1.06, bLen * 0.315],
        [L.rWaist, bLen * 0.55],
        [L.rWaist * 1.18, bLen * 0.575],
        [L.rWaist * 1.18, bLen * 0.610],
        [L.rWaist * 1.08, bLen * 0.640],
        [L.rWaist + (L.rBellOuter - L.rWaist) * 0.25, bLen * 0.74],
        [L.rWaist + (L.rBellOuter - L.rWaist) * 0.60, bLen * 0.85],
        [L.rBellOuter * 0.96, bLen * 0.935],
        [L.rBellOuter * 1.08, bLen * 0.965],
        [L.rBellOuter * 1.06, bLen * 0.992],
        [L.rBellOuter * 0.95, bLen],
        [L.rBellInner, bLen * 0.985],
        [L.rBellInner * 0.72, bLen * 0.86],
        [L.rWaist * 0.64, bLen * 0.66],
        [0, bLen * 0.62]
    ];
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(barrelProfile, 24), 0.14);
    const barrelMesh = markNamedPart(makeMesh('barrel_brass_bell', barrelGeo, matBrass));
    barrelMesh.rotation.x = Math.PI * 0.5;
    recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    // Deep Soot-Darkened Bore Liner & Subtle Ember Spark Inside Throat
    const boreGeo = makeLatheProfile([
        [0, bLen * 0.635],
        [L.rWaist * 0.60, bLen * 0.655],
        [L.rBellInner * 0.68, bLen * 0.84],
        [L.rBellInner * 0.60, bLen * 0.84],
        [0, bLen * 0.625]
    ], 16);
    const boreMesh = makeMesh('barrel_inner_bore', boreGeo, matBore, false);
    boreMesh.rotation.x = Math.PI * 0.5;
    recoilPivot.add(boreMesh);
    boreGeo.dispose();

    const boreEmberGeo = makeFaceted(new THREE.OctahedronGeometry(L.rWaist * 0.28, 0));
    const boreEmber = makeMesh('barrel_throat_ember', boreEmberGeo, matEmber, false);
    boreEmber.position.set(0, 0, bLen * 0.66);
    recoilPivot.add(boreEmber);
    boreEmberGeo.dispose();

    // Chunky Rear Notch Sight & Front Brass Bead Sight (Clear of +Z Bore Corridor)
    const rearSightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.018 * S, 0], [0.018 * S, 0], [0.014 * S, 0.022 * S],
        [0.006 * S, 0.022 * S], [0.004 * S, 0.010 * S], [-0.004 * S, 0.010 * S],
        [-0.006 * S, 0.022 * S], [-0.014 * S, 0.022 * S]
    ], 0.016 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.14);
    const rearSight = makeMesh('barrel_rear_sight', rearSightGeo, matSteel);
    rearSight.position.set(0, L.rBreech * 1.06, 0.036 * S);
    recoilPivot.add(rearSight);
    rearSightGeo.dispose();

    const beadGeo = makeLatheProfile([
        [0, 0], [0.010 * S, 0], [0.008 * S, 0.010 * S], [0.011 * S, 0.018 * S], [0.007 * S, 0.024 * S], [0, 0.026 * S]
    ], 12);
    const frontBead = makeMesh('barrel_front_bead_sight', beadGeo, matBrassDark);
    frontBead.position.set(0, L.rWaist * 1.12, bLen * 0.592);
    recoilPivot.add(frontBead);
    beadGeo.dispose();

    // Two Chunky Brass Barrel Bands Wrapping Barrel + Forend
    const bandZs = [L.breechZ + bLen * 0.34, L.breechZ + bLen * 0.54];
    const bandRivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < bandZs.length; i++) {
        const bz = bandZs[i];
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stockThickX + 0.020 * S, 0.098 * S, 0.032 * S, 0.010 * S, 2, 2.5), 0.14);
        const band = markNamedPart(makeMesh(`brass_barrel_band_${i + 1}`, bandGeo, matBrassDark));
        band.position.set(0, 0.068 * S, bz);
        animGroup.add(band);
        bandGeo.dispose();
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`band_${i + 1}_rivet_${sx > 0 ? 'l' : 'r'}`, bandRivetGeo, matBrass);
            riv.position.set(sx * (L.stockThickX * 0.5 + 0.011 * S), 0.068 * S, bz);
            animGroup.add(riv);
        }
    }

    // 3. Asymmetric Flintlock Mechanism (Right Side -X: Lockplate, Flash Pan, Core Ember, Hammer, Frizzen)
    const lockX = -(L.stockThickX * 0.5 + 0.008 * S);
    const lockPts = [
        [0.015 * S, 0.028 * S], [0.055 * S, 0.058 * S], [0.165 * S, 0.062 * S],
        [0.215 * S, 0.044 * S], [0.175 * S, 0.012 * S], [0.060 * S, 0.008 * S]
    ];
    const lockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lockPts, 0.016 * S, 0.004 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const lockMesh = markNamedPart(makeMesh('flintlock_brass_plate', lockGeo, matBrass));
    lockMesh.position.set(lockX, 0.012 * S, 0);
    animGroup.add(lockMesh);
    lockGeo.dispose();

    // Flash Pan & Energy Core Priming Ember
    const panGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.018 * S, 0.036 * S, 0.005 * S, 2, 2.4), 0.12);
    const panMesh = makeMesh('flintlock_flash_pan', panGeo, matBrassDark);
    panMesh.position.set(lockX - 0.014 * S, L.barrelY - 0.010 * S, 0.142 * S);
    animGroup.add(panMesh);
    panGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [lockX - 0.016 * S, L.barrelY + 0.002 * S, 0.142 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const panEmberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    corePivot.add(makeMesh('flintlock_priming_ember', panEmberGeo, matEmber, false));
    panEmberGeo.dispose();

    // Pivoting Flintlock Hammer / Cock
    const hammerPivot = markNamedPart(mountPivotAtLocal('hammer_pivot', animGroup, [lockX - 0.012 * S, 0.046 * S, 0.088 * S], {
        role: 'flintlock_hammer', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 12] }
    }));
    const hammerPts = [
        [-0.014 * S, -0.014 * S], [0.016 * S, -0.012 * S], [0.012 * S, 0.022 * S],
        [-0.016 * S, 0.056 * S], [0.018 * S, 0.082 * S], [0.032 * S, 0.068 * S],
        [0.006 * S, 0.046 * S], [0.028 * S, 0.018 * S], [-0.010 * S, 0.014 * S]
    ];
    const hammerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hammerPts, 0.014 * S, 0.0035 * S, {
        axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
    }), 0.14);
    hammerPivot.add(makeMesh('flintlock_hammer_cock', hammerGeo, matSteel));
    hammerGeo.dispose();

    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.026 * S, 0.004 * S, 2, 2.4), 0.12);
    const jawMesh = makeMesh('flintlock_hammer_jaw', jawGeo, matBrassDark);
    jawMesh.position.set(0, 0.072 * S, 0.022 * S);
    hammerPivot.add(jawMesh);
    jawGeo.dispose();

    const flintGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    const flintMesh = makeMesh('flintlock_flint_stone', flintGeo, matFlint);
    flintMesh.scale.set(0.75, 0.65, 1.35);
    flintMesh.position.set(0, 0.070 * S, 0.036 * S);
    hammerPivot.add(flintMesh);
    flintGeo.dispose();

    // Pivoting Frizzen / Steel Battery
    const frizzenPivot = markNamedPart(mountPivotAtLocal('frizzen_pivot', animGroup, [lockX - 0.014 * S, L.barrelY - 0.002 * S, 0.168 * S], {
        role: 'flintlock_frizzen', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] }
    }));
    const frizPts = [
        [-0.026 * S, 0.0], [0.008 * S, 0.0], [0.012 * S, 0.056 * S],
        [-0.004 * S, 0.062 * S], [-0.008 * S, 0.014 * S], [-0.028 * S, 0.012 * S]
    ];
    const frizGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frizPts, 0.016 * S, 0.003 * S, {
        axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2
    }), 0.14);
    frizzenPivot.add(makeMesh('flintlock_frizzen_steel', frizGeo, matSteel));
    frizGeo.dispose();

    // 4. Left-Side (+X) Back-3/4 Polish: Serpentine Sideplate, Saddle Ring Bar & Buttstock Medallion Decal
    const sideX = L.stockThickX * 0.5 + 0.007 * S;
    const sidePts = [
        [0.032 * S, 0.030 * S], [0.088 * S, 0.052 * S], [0.165 * S, 0.054 * S],
        [0.188 * S, 0.038 * S], [0.158 * S, 0.022 * S], [0.085 * S, 0.024 * S], [0.044 * S, 0.014 * S]
    ];
    const sideGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sidePts, 0.012 * S, 0.0035 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.14);
    const sidePlate = markNamedPart(makeMesh('brass_serpentine_sideplate', sideGeo, matBrass));
    sidePlate.position.set(sideX, 0.010 * S, 0);
    animGroup.add(sidePlate);
    sideGeo.dispose();

    const barGeo = makeTaperedTube([
        [sideX + 0.004 * S, 0.046 * S, 0.058 * S],
        [sideX + 0.020 * S, 0.046 * S, 0.082 * S],
        [sideX + 0.020 * S, 0.046 * S, 0.152 * S],
        [sideX + 0.004 * S, 0.046 * S, 0.172 * S]
    ], 0.006 * S, 16, 8);
    animGroup.add(makeMesh('cavalry_saddle_bar', barGeo, matSteel));
    barGeo.dispose();

    const saddleRingGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 6, 14);
    const saddleRing = makeMesh('cavalry_saddle_ring', saddleRingGeo, matBrass);
    saddleRing.position.set(sideX + 0.024 * S, 0.024 * S, 0.118 * S);
    saddleRing.rotation.y = Math.PI * 0.5;
    animGroup.add(saddleRing);
    saddleRingGeo.dispose();

    for (const rz of [0.062 * S, 0.162 * S]) {
        const boltL = makeMesh(`sideplate_bolt_${Math.round(rz * 1000)}`, bandRivetGeo, matSteel);
        boltL.position.set(sideX + 0.008 * S, 0.046 * S, rz);
        animGroup.add(boltL);
        const boltR = makeMesh(`lockplate_bolt_${Math.round(rz * 1000)}`, bandRivetGeo, matSteel);
        boltR.position.set(lockX - 0.009 * S, 0.036 * S, rz);
        animGroup.add(boltR);
    }
    bandRivetGeo.dispose();

    // Circular Brass Buttstock Escutcheon Medallion + 256px Corsair Crest Decal (+X face)
    const medGeo = makeLatheProfile([
        [0, 0], [L.rMedallion * 1.06, 0], [L.rMedallion, 0.008 * S], [0, 0.009 * S]
    ], 16);
    const medMesh = markNamedPart(makeMesh('stock_brass_medallion', medGeo, matBrass));
    medMesh.rotation.z = -Math.PI * 0.5;
    medMesh.position.set(L.stockThickX * 0.5 + 0.002 * S, -0.068 * S, -0.215 * S);
    animGroup.add(medMesh);
    medGeo.dispose();

    const crestMat = makeCanvasDecal('mat_blun_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.brassDark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.20);
        ctx2d.lineTo(w * 0.5, h * 0.78);
        ctx2d.moveTo(w * 0.30, h * 0.42);
        ctx2d.lineTo(w * 0.70, h * 0.42);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.62, w * 0.22, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.38 });
    mountSurfaceDecal('stock_medallion_crest', medMesh, crestMat, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 5. Optional Under-Barrel Ramrod & Thimbles (Structure Knob: hasUnderRamrod)
    if (L.hasUnderRamrod) {
        const ramY = 0.016 * S;
        const ramStartZ = L.breechZ + 0.10 * S;
        const ramEndZ = L.forendEndZ + 0.055 * S;
        const ramLen = Math.max(0.14 * S, ramEndZ - ramStartZ);
        const ramGeo = makeLatheProfile([
            [0, 0], [0.008 * S, 0], [0.0085 * S, ramLen * 0.86],
            [0.014 * S, ramLen * 0.94], [0.014 * S, ramLen], [0, ramLen]
        ], 12);
        const ramMesh = markNamedPart(makeMesh('underbarrel_ramrod', ramGeo, matWood));
        ramMesh.rotation.x = Math.PI * 0.5;
        ramMesh.position.set(0, ramY, ramStartZ);
        animGroup.add(ramMesh);
        ramGeo.dispose();

        const tipGeo = makeLatheProfile([
            [0, 0], [0.011 * S, 0], [0.0155 * S, 0.022 * S], [0.0155 * S, 0.036 * S], [0, 0.036 * S]
        ], 12);
        const ramTip = makeMesh('ramrod_brass_tip', tipGeo, matBrass);
        ramTip.rotation.x = Math.PI * 0.5;
        ramTip.position.set(0, ramY, ramEndZ - 0.024 * S);
        animGroup.add(ramTip);
        tipGeo.dispose();

        for (let i = 0; i < 2; i++) {
            const tz = ramStartZ + ramLen * (0.28 + i * 0.42);
            const thimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.028 * S, 0.034 * S, 0.008 * S, 2, 2.4), 0.12);
            const thim = makeMesh(`ramrod_brass_thimble_${i + 1}`, thimGeo, matBrassDark);
            thim.position.set(0, ramY + 0.006 * S, tz);
            animGroup.add(thim);
            thimGeo.dispose();
        }

        const swivelRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
        const swivelRing = makeMesh('forend_sling_swivel', swivelRingGeo, matSteel);
        swivelRing.position.set(0, ramY - 0.016 * S, L.forendEndZ - 0.038 * S);
        animGroup.add(swivelRing);
        swivelRingGeo.dispose();
    }

    // 6. Standard Sockets & Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, 0.022 * S, L.breechZ + L.barrelLen * 0.34], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ + 0.016 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_blunderbuss_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_blunderbuss_stock', type: 'box', parentNode: animGroup,
        center: [0, -0.068 * S, -0.18 * S], halfExtents: [L.stockThickX * 0.6, 0.082 * S, 0.16 * S], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
// Asset: brass_blunderbuss | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi pirate brass blunderbuss with flared bell barrel, flintlock hammer, recoil breech slide, and modular attachments.
export const meta = {
    id: 'brass_blunderbuss',
    name: 'Brass Blunderbuss',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'flintlock_action', 'energy_core'],
    sceneTags: ['weapon', 'firearm', 'blunderbuss', 'pirate', 'brass', 'flintlock', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'corsair_brass', options: ['corsair_brass', 'aged_bronze', 'royal_gilded'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.62, step: 0.04 },
        bellFlare: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.28, step: 0.08 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'classic', options: ['classic', 'boarding_lug', 'aether_coils'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Corsair Blunderbuss', values: { finish: 'corsair_brass', accentColor: '', barrelLength: 0.48, bellFlare: 1.0, attachmentStyle: 'classic', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Deck Hand Cannon', values: { finish: 'aged_bronze', accentColor: '', barrelLength: 0.36, bellFlare: 0.82, attachmentStyle: 'classic', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Admiral Boarding Gun', values: { finish: 'royal_gilded', accentColor: '', barrelLength: 0.62, bellFlare: 1.24, attachmentStyle: 'boarding_lug', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Aether Ember Cannon', values: { finish: 'corsair_brass', accentColor: '#FF9E2C', barrelLength: 0.50, bellFlare: 1.06, attachmentStyle: 'aether_coils', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arcane Brass Sweeper', values: { finish: 'aged_bronze', accentColor: '#00E5FF', barrelLength: 0.44, bellFlare: 1.18, attachmentStyle: 'aether_coils', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['corsair_cutlass', 'pirate_powder_keg', 'flintlock_dueling_pistol', 'brass_spyglass'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['corsair_brass', 'aged_bronze', 'royal_gilded'], 'corsair_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.36, 0.62, 0.48);
    const bellFlare = clamp(options.bellFlare, 0.78, 1.28, 1.0);
    const attachmentStyle = pick(options.attachmentStyle, ['classic', 'boarding_lug', 'aether_coils'], 'classic');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, barrelLength, bellFlare, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'royal_gilded' ? 'legendary' : (finish === 'corsair_brass' ? 'epic' : 'rare')
    });

    const PALETTES = {
        corsair_brass: { brass: '#D4A24C', iron: '#3A414A', wood: '#7D4F2A', leather: '#52321C', steel: '#B8C4D0', glow: '#FF9E2C' },
        aged_bronze: { brass: '#A97843', iron: '#2F353D', wood: '#5E3B21', leather: '#3F2718', steel: '#9AA6B4', glow: '#FF6B2B' },
        royal_gilded: { brass: '#E2B857', iron: '#353C48', wood: '#6A3826', leather: '#6B242E', steel: '#D0DAE4', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.corsair_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bLen = barrelLength * S;
    const bStartZ = 0.055 * S;
    const L = strictLayout({
        S,
        barrelLen: bLen,
        barrelStartZ: bStartZ,
        muzzleZ: bStartZ + bLen,
        barrelY: 0.094 * S,
        rBreech: 0.036 * S,
        rBarrel: 0.029 * S,
        rBell: 0.068 * bellFlare * S,
        rBore: 0.024 * S,
        forendEndZ: bStartZ + bLen * 0.56,
        stockThickX: 0.056 * S,
        recW: 0.064 * S,
        recH: 0.058 * S,
        recD: 0.155 * S,
        recoilStroke: 0.042 * S,
        rRamrod: 0.0085 * S,
        rRivet: 0.0065 * S
    });

    const matBrass = makeMat('mat_blunder_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_blunder_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84,
        weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_blunder_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matWood = makeMat('mat_blunder_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood',
        aoMode: 'warm'
    });
    const matLeather = makeMat('mat_blunder_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.78, metalness: 0.03, microKind: 'leather'
    });
    const matEmber = makeMat('mat_blunder_ember', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBoreDark = makeMat('mat_blunder_bore', 'metal_hardware', {
        color: '#191D22', roughness: 0.65, metalness: 0.28
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.corsair_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_blunder_brass) matByName.mat_blunder_brass.color.set(p.brass);
        if (matByName.mat_blunder_iron) matByName.mat_blunder_iron.color.set(p.iron);
        if (matByName.mat_blunder_wood) matByName.mat_blunder_wood.color.set(p.wood);
        if (matByName.mat_blunder_leather) matByName.mat_blunder_leather.color.set(p.leather);
        if (matByName.mat_blunder_steel) matByName.mat_blunder_steel.color.set(p.steel);
        if (matByName.mat_blunder_ember) {
            matByName.mat_blunder_ember.color.set(g);
            setDayEmissive(matByName.mat_blunder_ember, g, 0.32);
            setNightEmissive(matByName.mat_blunder_ember, g, 1.55);
        }
    });

    // 1. Sculpted Hardwood Stock, Ergonomic Wrist Grip (at [0,0,0]) & Forend
    const stockPts = [
        [-0.31 * S, -0.108 * S],
        [-0.30 * S, 0.022 * S],
        [-0.085 * S, 0.036 * S],
        [0.015 * S, 0.048 * S],
        [0.065 * S, 0.066 * S],
        [L.forendEndZ, 0.062 * S],
        [L.forendEndZ + 0.016 * S, 0.036 * S],
        [0.14 * S, 0.014 * S],
        [0.042 * S, -0.018 * S],
        [-0.018 * S, -0.042 * S],
        [-0.14 * S, -0.070 * S]
    ];
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stockPts, L.stockThickX, 0.012 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.08);
    const stockMesh = markNamedPart(makeMesh('blunder_stock', stockGeo, matWood));
    animGroup.add(stockMesh);
    stockGeo.dispose();

    // Leather Grip Wrap around [0, 0, 0]
    for (let i = 0; i < 4; i++) {
        const tz = -0.024 * S + i * 0.017 * S;
        const ty = -0.008 * S + i * 0.007 * S;
        const wrapGeo = makeRoundedBox(L.stockThickX + 0.010 * S, 0.072 * S, 0.014 * S, 0.004 * S, 2, 2.4);
        const wrap = makeMesh(`grip_leather_wrap_${i}`, wrapGeo, matLeather);
        wrap.position.set(0, ty, tz);
        wrap.rotation.x = 0.28;
        animGroup.add(wrap);
        wrapGeo.dispose();
    }

    // Heavy Curved Brass Buttplate on Rear Stock (-Z)
    const buttPts = [
        [-0.326 * S, -0.114 * S],
        [-0.314 * S, 0.028 * S],
        [-0.278 * S, 0.034 * S],
        [-0.292 * S, 0.016 * S],
        [-0.302 * S, -0.100 * S],
        [-0.278 * S, -0.106 * S]
    ];
    const buttGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttPts, L.stockThickX + 0.010 * S, 0.007 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const buttPlate = markNamedPart(makeMesh('blunder_buttplate', buttGeo, matBrass));
    animGroup.add(buttPlate);
    buttGeo.dispose();

    // Forend Brass Nose Cap
    const noseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stockThickX + 0.008 * S, 0.044 * S, 0.036 * S, 0.009 * S, 2, 2.4));
    const noseCap = makeMesh('forend_nose_cap', noseGeo, matBrass);
    noseCap.position.set(0, 0.048 * S, L.forendEndZ + 0.004 * S);
    animGroup.add(noseCap);
    noseGeo.dispose();

    // 2. Dark Iron Receiver Core & Recessed Side Lockplates
    const recGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, L.recD, 0.011 * S, 2, 2.5));
    const receiverMesh = markNamedPart(makeMesh('blunder_receiver', recGeo, matIron));
    receiverMesh.position.set(0, 0.078 * S, 0.095 * S);
    animGroup.add(receiverMesh);
    recGeo.dispose();

    const lockRGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.014 * S, 0.044 * S, 0.132 * S, 0.007 * S, 0.005 * S, 0.003 * S, { upAxis: '-x' }));
    const lockPlateR = markNamedPart(makeMesh('flintlock_lockplate_r', lockRGeo, matBrass));
    lockPlateR.position.set(-(L.recW * 0.5 + 0.004 * S), 0.072 * S, 0.095 * S);
    animGroup.add(lockPlateR);
    lockRGeo.dispose();

    const lockLGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.014 * S, 0.044 * S, 0.132 * S, 0.007 * S, 0.005 * S, 0.003 * S, { upAxis: '+x' }));
    const lockPlateL = markNamedPart(makeMesh('flintlock_sideplate_l', lockLGeo, matBrass));
    lockPlateL.position.set(L.recW * 0.5 + 0.004 * S, 0.072 * S, 0.095 * S);
    animGroup.add(lockPlateL);
    lockLGeo.dispose();

    // 3. Flared Bell-Mouth Brass Barrel (Watertight Lathe, +Y -> +Z via rotation.x = +PI/2)
    const barrelPairs = [
        [0, 0],
        [L.rBreech, 0],
        [L.rBreech, bLen * 0.11],
        [L.rBreech * 1.15, bLen * 0.125],
        [L.rBreech * 1.15, bLen * 0.165],
        [L.rBarrel * 1.04, bLen * 0.18],
        [L.rBarrel * 0.94, bLen * 0.53],
        [L.rBarrel * 1.12, bLen * 0.545],
        [L.rBarrel * 1.12, bLen * 0.585],
        [L.rBarrel * 1.02, bLen * 0.62],
        [L.rBell * 0.68, bLen * 0.77],
        [L.rBell * 0.88, bLen * 0.89],
        [L.rBell, bLen * 0.955],
        [L.rBell * 1.06, bLen * 0.985],
        [L.rBell * 1.01, bLen],
        [L.rBell * 0.84, bLen],
        [L.rBore * 1.35, bLen * 0.86],
        [L.rBore, bLen * 0.72],
        [0, bLen * 0.70]
    ];
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(barrelPairs, 24, null, 28), 0.10);
    const barrelMesh = markNamedPart(makeMesh('blunder_bell_barrel', barrelGeo, matBrass));
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(0, L.barrelY, L.barrelStartZ);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    // Dark Inner Bore Throat Ring & Deep Ember Disc
    const throatGeo = makeLatheProfile([
        [0, 0], [L.rBore * 0.92, 0], [L.rBore * 0.92, 0.016 * S], [0, 0.016 * S]
    ], 16);
    const throatMesh = makeMesh('barrel_bore_plug', throatGeo, matBoreDark);
    throatMesh.rotation.x = Math.PI * 0.5;
    throatMesh.position.set(0, L.barrelY, L.barrelStartZ + bLen * 0.705);
    animGroup.add(throatMesh);
    throatGeo.dispose();

    // Chunky Brass Barrel Bands clasping Barrel to Forend
    const bandFracs = [0.28, 0.52];
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (let bi = 0; bi < bandFracs.length; bi++) {
        const bz = L.barrelStartZ + bLen * bandFracs[bi];
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stockThickX + 0.014 * S, 0.088 * S, 0.028 * S, 0.008 * S, 2, 2.5));
        const band = markNamedPart(makeMesh(`barrel_band_${bi + 1}`, bandGeo, matBrass));
        band.position.set(0, 0.072 * S, bz);
        animGroup.add(band);
        bandGeo.dispose();
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`band_rivet_${bi + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
            riv.position.set(sx * (L.stockThickX * 0.5 + 0.008 * S), 0.068 * S, bz);
            animGroup.add(riv);
        }
    }

    // Stock Buttplate & Receiver Rivets
    for (const sx of [-1, 1]) {
        for (const rz of [0.048 * S, 0.142 * S]) {
            const sriv = makeMesh(`lock_screw_${sx > 0 ? 'l' : 'r'}_${rz > 0.1 * S ? 'f' : 'b'}`, rivetGeo, matSteel);
            sriv.position.set(sx * (L.recW * 0.5 + 0.011 * S), 0.072 * S, rz);
            animGroup.add(sriv);
        }
        const briv = makeMesh(`butt_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
        briv.position.set(sx * (L.stockThickX * 0.5 + 0.005 * S), -0.042 * S, -0.305 * S);
        animGroup.add(briv);
    }
    rivetGeo.dispose();

    // 4. Recoil Slide Pivot (Prismatic -Z Breech Shroud + Rear Peep Sight)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.barrelStartZ], {
        role: 'weapon_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));
    const recoilHost = makeOffsetGroup(recoilPivot, 'recoil_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const breechShroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBreech * 2.15, 0.032 * S, 0.095 * S, 0.008 * S, 2, 2.5));
    const breechShroud = markNamedPart(makeMesh('breech_top_shroud', breechShroudGeo, matIron));
    breechShroud.position.set(0, L.rBreech * 0.72, 0.045 * S);
    recoilHost.add(breechShroud);
    breechShroudGeo.dispose();

    const sightRearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, 0], [0.022 * S, 0], [0.016 * S, 0.026 * S],
        [0.006 * S, 0.026 * S], [0.005 * S, 0.014 * S], [-0.005 * S, 0.014 * S],
        [-0.006 * S, 0.026 * S], [-0.016 * S, 0.026 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
    const rearSight = makeMesh('rear_peep_sight', sightRearGeo, matBrass);
    rearSight.position.set(0, L.rBreech * 0.92, 0.018 * S);
    recoilHost.add(rearSight);
    sightRearGeo.dispose();

    // Front Brass Bead Sight (Strictly Behind MuzzleZ)
    const frontSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.020 * S, 0.022 * S, 0.004 * S, 2, 2.4));
    const frontSight = makeMesh('front_bead_sight', frontSightGeo, matSteel);
    frontSight.position.set(0, L.barrelY + L.rBell * 0.95, L.barrelStartZ + bLen * 0.93);
    animGroup.add(frontSight);
    frontSightGeo.dispose();

    // 5. Articulated Flintlock Hammer (Cock + Flint) & Flashpan/Frizzen on -X Lockplate
    const hammerPivot = markNamedPart(mountPivotAtLocal('hammer_pivot', animGroup, [-(L.recW * 0.5 + 0.016 * S), 0.074 * S, 0.072 * S], {
        role: 'flintlock_hammer', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 10] }
    }));
    const hammerNeckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, -0.010 * S], [0.014 * S, -0.008 * S], [0.008 * S, 0.030 * S],
        [0.026 * S, 0.056 * S], [0.012 * S, 0.068 * S], [-0.012 * S, 0.044 * S], [-0.018 * S, 0.012 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    hammerPivot.add(makeMesh('flintlock_hammer_arm', hammerNeckGeo, matIron));
    hammerNeckGeo.dispose();

    const flintGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
    const flintMesh = makeMesh('flintlock_flint_stone', flintGeo, matSteel);
    flintMesh.position.set(0, 0.056 * S, 0.020 * S);
    flintMesh.scale.set(0.85, 0.72, 1.35);
    hammerPivot.add(flintMesh);
    flintGeo.dispose();

    // Frizzen & Flashpan ahead of Hammer
    const panGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.016 * S, 0.036 * S, 0.004 * S, 2, 2.4));
    const flashPan = makeMesh('flintlock_flashpan', panGeo, matBrass);
    flashPan.position.set(-(L.recW * 0.5 + 0.014 * S), 0.088 * S, 0.125 * S);
    animGroup.add(flashPan);
    panGeo.dispose();

    const frizzenGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, 0], [0.010 * S, 0], [0.016 * S, 0.042 * S], [0.002 * S, 0.048 * S], [-0.006 * S, 0.016 * S]
    ], 0.012 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    const frizzen = makeMesh('flintlock_frizzen', frizzenGeo, matSteel);
    frizzen.position.set(-(L.recW * 0.5 + 0.014 * S), 0.094 * S, 0.136 * S);
    animGroup.add(frizzen);
    frizzenGeo.dispose();

    // 6. Brass Trigger Guard & Articulated Trigger
    const guardPts = [
        [0, -0.022 * S, 0.008 * S],
        [0, -0.054 * S, 0.028 * S],
        [0, -0.056 * S, 0.072 * S],
        [0, -0.026 * S, 0.105 * S],
        [0, 0.014 * S, 0.122 * S]
    ];
    const tGuardGeo = bakeConvexEdgeHighlight(makeTaperedTube(guardPts, [0.011 * S, 0.010 * S, 0.010 * S, 0.010 * S, 0.011 * S], 18, 8, {
        profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0]
    }), 0.12);
    const triggerGuard = markNamedPart(makeMesh('blunder_trigger_guard', tGuardGeo, matBrass));
    animGroup.add(triggerGuard);
    tGuardGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, 0.010 * S, 0.062 * S], {
        role: 'weapon_trigger', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-26, 0] }
    }));
    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.005 * S, 0], [0.006 * S, 0], [0.002 * S, -0.032 * S], [-0.009 * S, -0.044 * S], [-0.012 * S, -0.036 * S], [-0.004 * S, -0.018 * S]
    ], 0.008 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.12);
    triggerPivot.add(makeMesh('blunder_trigger', trigGeo, matSteel));
    trigGeo.dispose();

    // 7. Under-Barrel Ramrod & Pipes (Ends well behind MuzzleZ)
    const ramLen = bLen * 0.62;
    const ramGeo = makeLatheProfile([
        [0, 0], [L.rRamrod * 0.85, 0], [L.rRamrod * 0.85, ramLen * 0.88],
        [L.rRamrod * 1.45, ramLen * 0.92], [L.rRamrod * 1.45, ramLen], [0, ramLen]
    ], 12);
    const ramrod = markNamedPart(makeMesh('underbarrel_ramrod', ramGeo, matWood));
    ramrod.rotation.x = Math.PI * 0.5;
    ramrod.position.set(0, 0.022 * S, L.barrelStartZ + 0.07 * S);
    animGroup.add(ramrod);
    ramGeo.dispose();

    for (let pi = 0; pi < 2; pi++) {
        const pipeGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.026 * S, 0.006 * S, 2, 2.4);
        const pipe = makeMesh(`ramrod_pipe_${pi + 1}`, pipeGeo, matBrass);
        pipe.position.set(0, 0.024 * S, L.barrelStartZ + 0.12 * S + pi * (ramLen * 0.42));
        animGroup.add(pipe);
        pipeGeo.dispose();
    }

    // 8. Core Pivot (Localized Breech Ember / Aether Primer Gem)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.barrelY + L.rBreech * 1.02, L.barrelStartZ + 0.062 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    corePivot.add(makeMesh('breech_ember_core', emberGeo, matEmber, false));
    emberGeo.dispose();

    // 9. Structure Knob: attachmentStyle ('classic' | 'boarding_lug' | 'aether_coils')
    if (attachmentStyle === 'boarding_lug') {
        const lugLen = bLen * 0.34;
        const lugZ0 = L.forendEndZ - 0.015 * S;
        const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0.028 * S], [lugLen * 0.92, 0.022 * S], [lugLen, -0.022 * S],
            [lugLen * 0.62, -0.068 * S], [lugLen * 0.14, -0.056 * S], [0, -0.012 * S]
        ], 0.016 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.16);
        const lugMesh = markNamedPart(makeMesh('boarding_cleaver_lug', lugGeo, matSteel));
        lugMesh.position.set(0, 0.014 * S, lugZ0);
        animGroup.add(lugMesh);
        lugGeo.dispose();

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.036 * S, 0.044 * S, 0.008 * S, 2, 2.4));
        const lugClamp = makeMesh('boarding_lug_clamp', clampGeo, matBrass);
        lugClamp.position.set(0, 0.038 * S, lugZ0 + 0.024 * S);
        animGroup.add(lugClamp);
        clampGeo.dispose();
    } else if (attachmentStyle === 'aether_coils') {
        const coilLen = bLen * 0.28;
        const coilZ = L.barrelStartZ + bLen * 0.24;
        const coilGeo = makeLatheProfile([
            [0, 0], [0.017 * S, 0], [0.017 * S, coilLen * 0.18],
            [0.013 * S, coilLen * 0.22], [0.013 * S, coilLen * 0.78],
            [0.017 * S, coilLen * 0.82], [0.017 * S, coilLen], [0, coilLen]
        ], 14);
        const vialGeo = makeLatheProfile([
            [0, 0], [0.015 * S, 0], [0.015 * S, coilLen * 0.52], [0, coilLen * 0.52]
        ], 12);
        const brkGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.022 * S, 0.004 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const cx = sx * (L.rBarrel + 0.024 * S);
            const coil = markNamedPart(makeMesh(`aether_coil_${tag}`, coilGeo, matBrass));
            coil.rotation.x = Math.PI * 0.5;
            coil.position.set(cx, L.barrelY - 0.006 * S, coilZ);
            animGroup.add(coil);

            const vial = makeMesh(`aether_vial_${tag}`, vialGeo, matEmber, false);
            vial.rotation.x = Math.PI * 0.5;
            vial.position.set(cx, L.barrelY - 0.006 * S, coilZ + coilLen * 0.24);
            animGroup.add(vial);

            const brk = makeMesh(`aether_bracket_${tag}`, brkGeo, matIron);
            brk.position.set(sx * (L.rBarrel + 0.008 * S), L.barrelY - 0.006 * S, coilZ + coilLen * 0.5);
            animGroup.add(brk);
        }
        coilGeo.dispose();
        vialGeo.dispose();
        brkGeo.dispose();
    } else {
        // Classic ornate side brass scroll escutcheon on stock cheek
        const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.055 * S, -0.014 * S], [0.055 * S, -0.008 * S], [0.042 * S, 0.014 * S],
            [0, 0.020 * S], [-0.045 * S, 0.012 * S]
        ], 0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
        const escMesh = markNamedPart(makeMesh('stock_brass_escutcheon', escGeo, matBrass));
        escMesh.position.set(L.stockThickX * 0.5 + 0.002 * S, -0.032 * S, -0.17 * S);
        animGroup.add(escMesh);
        escGeo.dispose();
    }

    // 10. 256px Engraved Naval Crest Decal on Unobstructed Left Receiver Sideplate (+X)
    const crestMat = makeCanvasDecal('mat_blunder_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.44, h * 0.22, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.font = 'bold 28px serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MK-IV', w * 0.5, h * 0.82, w * 0.78);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.42 });
    mountSurfaceDecal('receiver_maker_plate', lockPlateL, crestMat, [0.092 * S, 0.028 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 11. Strongly-Bound Ranged Weapon Sockets & Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, 0.034 * S, L.barrelStartZ + bLen * 0.36], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.barrelY + L.rBreech + 0.016 * S, L.barrelStartZ + 0.08 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_blunderbuss_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
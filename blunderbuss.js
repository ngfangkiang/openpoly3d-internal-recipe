// Asset: blunderbuss | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Buccaneer Brass Blunderbuss — Chunky Vinyl-Chibi Flintlock Firearm (ranged_firearm)
// Strict +Z Muzzle Corridor | Grip-Center [0,0,0] | Articulated Recoil Slide, Flintlock Hammer & Trigger

export const meta = {
    id: 'blunderbuss',
    name: 'Buccaneer Brass Blunderbuss',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'flintlock_mechanism', 'muzzle_flare'],
    sceneTags: ['weapon', 'firearm', 'blunderbuss', 'pirate', 'flintlock', 'brass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.62, step: 0.04 },
        bellFlare: { type: 'number', group: 'proportion', default: 0.072, min: 0.052, max: 0.095, step: 0.008 },
        hasRamrodAndSwivel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Captain Brass Blunderbuss', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.48, bellFlare: 0.072, hasRamrodAndSwivel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Deckhand Short-Bell', values: { rarity: 'common', accentColor: '', barrelLength: 0.36, bellFlare: 0.056, hasRamrodAndSwivel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Admiral Broadside Cannon', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.62, bellFlare: 0.092, hasRamrodAndSwivel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cursed Ember Flintlock', values: { rarity: 'epic', accentColor: '#FF6B00', barrelLength: 0.50, bellFlare: 0.076, hasRamrodAndSwivel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide-Mouth Swivel Gun', values: { rarity: 'rare', accentColor: '#00E5FF', barrelLength: 0.42, bellFlare: 0.092, hasRamrodAndSwivel: false, nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['pirate_cutlass', 'flintlock_dueling_pistol', 'buccaneer_powder_horn', 'corsair_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeLatheProfile,
        makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.36, 0.62, 0.48);
    const bellFlare = clamp(options.bellFlare, 0.052, 0.095, 0.072);
    const hasRamrodAndSwivel = options.hasRamrodAndSwivel !== undefined ? Boolean(options.hasRamrodAndSwivel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, bellFlare, hasRamrodAndSwivel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { wood: '#8A5A36', brass: '#B89252', steel: '#4A525C', leather: '#523622', cloth: '#6E7885', glow: '#FF9E2C' },
        rare: { wood: '#6E4226', brass: '#C8A258', steel: '#5B6B7C', leather: '#3F2A1D', cloth: '#2F6FD6', glow: '#00E5FF' },
        epic: { wood: '#4E2C28', brass: '#C48A3E', steel: '#343A46', leather: '#2E1E24', cloth: '#8E3B9E', glow: '#FF6B00' },
        legendary: { wood: '#7A4624', brass: '#D8A648', steel: '#3A424D', leather: '#4E2E1A', cloth: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        barrelLen: barrelLength * S,
        rBell: bellFlare * S,
        rBreech: 0.036 * S,
        rNeck: 0.025 * S,
        barrelY: 0.064 * S,
        breechZ: 0.055 * S,
        muzzleZ: (0.055 + barrelLength) * S,
        stockThickX: 0.054 * S,
        buttZ: -0.295 * S,
        buttY: -0.078 * S,
        forendEndZ: (0.055 + barrelLength * 0.62) * S,
        forendY: 0.028 * S,
        lockX: 0.029 * S,
        recoilStroke: 0.042 * S,
        rMedallion: 0.030 * S,
        rRamrod: 0.0075 * S,
        hasRamrodAndSwivel
    });

    const matWood = makeMat('mat_bb_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_bb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matSteel = makeMat('mat_bb_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matLeather = makeMat('mat_bb_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matCloth = makeMat('mat_bb_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBore = makeMat('mat_bb_bore', 'primary_surface', {
        color: '#191C21', roughness: 0.90, metalness: 0.04
    });
    const matFlint = makeMat('mat_bb_flint', 'stone_mineral', {
        color: '#5C6470', roughness: 0.86, metalness: 0.04, microKind: 'stone'
    });
    const matEmber = makeMat('mat_bb_ember', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bb_wood) matByName.mat_bb_wood.color.set(p.wood);
        if (matByName.mat_bb_brass) matByName.mat_bb_brass.color.set(p.brass);
        if (matByName.mat_bb_steel) matByName.mat_bb_steel.color.set(p.steel);
        if (matByName.mat_bb_leather) matByName.mat_bb_leather.color.set(p.leather);
        if (matByName.mat_bb_cloth) matByName.mat_bb_cloth.color.set(p.cloth);
        if (matByName.mat_bb_ember) {
            matByName.mat_bb_ember.color.set(g);
            setDayEmissive(matByName.mat_bb_ember, g, 0.32);
            setNightEmissive(matByName.mat_bb_ember, g, 1.50);
        }
    });

    // 1. Sculpted Wooden Stock & Forend (Grip center locked strictly at [0, 0, 0])
    const stockPts = [
        [L.buttZ, L.buttY - 0.056 * S],
        [L.buttZ - 0.008 * S, L.buttY + 0.046 * S],
        [-0.145 * S, 0.012 * S],
        [-0.048 * S, 0.024 * S],
        [0.025 * S, 0.036 * S],
        [0.085 * S, 0.058 * S],
        [L.forendEndZ, 0.052 * S],
        [L.forendEndZ - 0.014 * S, 0.010 * S],
        [0.145 * S, 0.006 * S],
        [0.055 * S, -0.006 * S],
        [0.005 * S, -0.024 * S],
        [-0.055 * S, -0.034 * S],
        [-0.140 * S, -0.072 * S]
    ];
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stockPts, L.stockThickX, 0.012 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.08);
    const stockMesh = markNamedPart(makeMesh('blunderbuss_stock', stockGeo, matWood));
    animGroup.add(stockMesh);
    stockGeo.dispose();

    // Sculpted Brass Buttplate wrapping rear stock heel & toe
    const buttPlatePts = [
        [L.buttZ - 0.016 * S, L.buttY - 0.062 * S],
        [L.buttZ - 0.024 * S, L.buttY + 0.050 * S],
        [L.buttZ + 0.022 * S, L.buttY + 0.056 * S],
        [L.buttZ + 0.012 * S, L.buttY + 0.036 * S],
        [L.buttZ + 0.004 * S, L.buttY - 0.050 * S],
        [L.buttZ + 0.018 * S, L.buttY - 0.060 * S]
    ];
    const buttPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttPlatePts, L.stockThickX * 1.08, 0.008 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const buttPlate = markNamedPart(makeMesh('stock_buttplate', buttPlateGeo, matBrass));
    animGroup.add(buttPlate);
    buttPlateGeo.dispose();

    // Tactile Leather Grip Wrap around [0, 0, 0] wrist
    const gripWrapPts = [
        [-0.042 * S, -0.004 * S], [-0.018 * S, 0.000 * S],
        [0.006 * S, 0.004 * S], [0.032 * S, 0.008 * S]
    ];
    for (let i = 0; i < gripWrapPts.length; i++) {
        const [gz, gy] = gripWrapPts[i];
        const bandGeo = makeRoundedBox(L.stockThickX * 1.14, 0.056 * S, 0.020 * S, 0.007 * S, 2, 2.4);
        const band = makeMesh(`grip_leather_band_${i + 1}`, bandGeo, matLeather);
        band.position.set(0, gy, gz);
        band.rotation.x = 0.22;
        animGroup.add(band);
        bandGeo.dispose();
    }

    // Brass Forend Nosecap
    const noseCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stockThickX * 1.06, 0.048 * S, 0.036 * S, 0.008 * S, 2, 2.4), 0.14);
    const noseCap = markNamedPart(makeMesh('forend_nosecap', noseCapGeo, matBrass));
    noseCap.position.set(0, L.forendY + 0.004 * S, L.forendEndZ - 0.004 * S);
    animGroup.add(noseCap);
    noseCapGeo.dispose();

    // Brass Cheek Medallions & Circular 512px Maritime Decals on BOTH +X and -X sides
    const compassMat = makeCanvasDecal('mat_bb_compass_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: '#2B2118', primaryColor: pal.brass, accentColor: glowHex, transparentBg: false
        });
    }, { width: 512, height: 512, roughness: 0.28, metalness: 0.35, clipCircle: true });

    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rMedallion, 0], [L.rMedallion * 0.96, 0.009 * S], [L.rMedallion * 0.84, 0.012 * S], [0, 0.012 * S]
    ], 18), 0.12);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const med = makeMesh(`stock_medallion_${sideTag}`, medGeo, matBrass);
        med.position.set(sx * (L.stockThickX * 0.50), L.buttY + 0.004 * S, L.buttZ + 0.095 * S);
        med.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(med);

        mountSurfaceDecal(`stock_compass_decal_${sideTag}`, med, compassMat, [L.rMedallion * 1.56, L.rMedallion * 1.56], {
            face: sx > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }
    medGeo.dispose();

    // 2. Brass Trigger Guard & Articulated Trigger
    const guardCurve = [
        [0, -0.022 * S, -0.022 * S],
        [0, -0.068 * S, 0.005 * S],
        [0, -0.072 * S, 0.068 * S],
        [0, -0.036 * S, 0.112 * S],
        [0, -0.002 * S, 0.135 * S]
    ];
    const trigGuardGeo = bakeConvexEdgeHighlight(makeTaperedTube(guardCurve, [0.012 * S, 0.013 * S, 0.013 * S, 0.012 * S, 0.011 * S], 18, 8, {
        profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0], capEnds: true
    }), 0.14);
    const trigGuard = markNamedPart(makeMesh('trigger_guard', trigGuardGeo, matBrass));
    animGroup.add(trigGuard);
    trigGuardGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, -0.008 * S, 0.056 * S], {
        role: 'trigger', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-24, 0] }
    }));
    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.006 * S, 0.004 * S], [0.008 * S, 0.004 * S],
        [0.006 * S, -0.026 * S], [-0.010 * S, -0.044 * S],
        [-0.018 * S, -0.038 * S], [-0.004 * S, -0.018 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    const triggerMesh = makeMesh('trigger_blade', trigGeo, matSteel);
    triggerPivot.add(triggerMesh);
    trigGeo.dispose();

    // 3. Breech Tang & Rear Notch Sight (Stationary on Stock Top)
    const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.014 * S, 0.088 * S, 0.004 * S, 2, 2.4), 0.12);
    const tangMesh = markNamedPart(makeMesh('breech_tang', tangGeo, matSteel));
    tangMesh.position.set(0, L.barrelY - 0.008 * S, L.breechZ - 0.028 * S);
    tangMesh.rotation.x = 0.24;
    animGroup.add(tangMesh);
    tangGeo.dispose();

    const rearSightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.016 * S, 0], [0.016 * S, 0], [0.012 * S, 0.018 * S],
        [0.004 * S, 0.018 * S], [0, 0.009 * S], [-0.004 * S, 0.018 * S], [-0.012 * S, 0.018 * S]
    ], 0.014 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.14);
    const rearSight = makeMesh('rear_notch_sight', rearSightGeo, matBrass);
    rearSight.position.set(0, L.barrelY + L.rBreech * 0.88, L.breechZ + 0.022 * S);
    animGroup.add(rearSight);
    rearSightGeo.dispose();

    // 4. Prismatic Recoil Slide Pivot + Flared Brass Bell Barrel Assembly (Slides strictly -Z)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.breechZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, slideAxis: [0, 0, -1], defaultOpenRatio: 0
    }));

    // Watertight Thick-Walled Flared Brass Blunderbuss Barrel (+Y lathe rotated +90° X -> +Z)
    const bLen = L.barrelLen;
    const barrelProfile = [
        [0, 0],
        [L.rBreech, 0],
        [L.rBreech, bLen * 0.28],
        [L.rBreech * 1.09, bLen * 0.305],
        [L.rNeck * 1.08, bLen * 0.34],
        [L.rNeck, bLen * 0.56],
        [L.rNeck * 1.06, bLen * 0.68],
        [L.rNeck * 1.32, bLen * 0.78],
        [L.rBell * 0.78, bLen * 0.88],
        [L.rBell * 0.98, bLen * 0.955],
        [L.rBell * 1.08, bLen * 0.985],
        [L.rBell * 1.01, bLen],
        [L.rBell * 0.78, bLen],
        [L.rBell * 0.56, bLen * 0.88],
        [L.rNeck * 0.62, bLen * 0.68],
        [0, bLen * 0.64]
    ];
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(barrelProfile, 24), 0.14);
    const barrelMesh = markNamedPart(makeMesh('blunderbuss_bell_barrel', barrelGeo, matBrass));
    barrelMesh.rotation.x = Math.PI * 0.5;
    recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    // Faceted Octagonal Breech Jacket over rear 29% of barrel for Big-Medium-Small contrast
    const octBreechGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.008 * S],
        [L.rBreech * 1.12, -0.008 * S],
        [L.rBreech * 1.16, bLen * 0.04],
        [L.rBreech * 1.12, bLen * 0.27],
        [L.rBreech * 1.02, bLen * 0.295],
        [0, bLen * 0.295]
    ], 8)), 0.16);
    const octBreech = markNamedPart(makeMesh('barrel_octagonal_breech', octBreechGeo, matSteel));
    octBreech.rotation.x = Math.PI * 0.5;
    octBreech.rotation.z = Math.PI / 8;
    recoilPivot.add(octBreech);
    octBreechGeo.dispose();

    // Recessed Soot-Black Inner Bore Throat Disc (zero coplanar overlap)
    const boreDiscGeo = makeLatheProfile([
        [0, 0], [L.rNeck * 0.56, 0], [L.rNeck * 0.56, 0.008 * S], [0, 0.008 * S]
    ], 16);
    const boreDisc = makeMesh('barrel_inner_soot_plug', boreDiscGeo, matBore, false);
    boreDisc.rotation.x = Math.PI * 0.5;
    boreDisc.position.set(0, 0, bLen * 0.665);
    recoilPivot.add(boreDisc);
    boreDiscGeo.dispose();

    // 2 Chunky Barrel Retaining Bands strapping barrel to forend
    const bandFracs = [0.37, 0.58];
    for (let i = 0; i < bandFracs.length; i++) {
        const bz = bLen * bandFracs[i];
        const bandRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.011 * S], [L.rNeck * 1.24, -0.011 * S],
            [L.rNeck * 1.30, 0], [L.rNeck * 1.24, 0.011 * S], [0, 0.011 * S]
        ], 18), 0.14);
        const bandRing = makeMesh(`barrel_band_${i + 1}`, bandRingGeo, matSteel);
        bandRing.rotation.x = Math.PI * 0.5;
        bandRing.position.set(0, 0, bz);
        recoilPivot.add(bandRing);
        bandRingGeo.dispose();

        const strapLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stockThickX * 1.09, 0.044 * S, 0.022 * S, 0.005 * S, 2, 2.4), 0.12);
        const strapLug = makeMesh(`barrel_band_lug_${i + 1}`, strapLugGeo, matBrass);
        strapLug.position.set(0, -0.032 * S, bz);
        recoilPivot.add(strapLug);
        strapLugGeo.dispose();
    }

    // Glowing Breech Proof-Mark Rune Inlay on top flat of octagonal breech (localized <= 10% accent)
    const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)));
    for (let i = 0; i < 3; i++) {
        const rune = makeMesh(`breech_rune_pip_${i + 1}`, runeGeo, matEmber, false);
        rune.scale.set(0.95, 0.45, 1.35);
        rune.position.set(0, L.rBreech * 1.05, bLen * (0.09 + i * 0.065));
        recoilPivot.add(rune);
    }
    runeGeo.dispose();

    // Front Brass Bead Sight perched on top of bell collar (strictly behind muzzleZ & outside bore corridor)
    const sightBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.018 * S, 0.024 * S, 0.003 * S, 2, 2.4), 0.14);
    const sightBase = makeMesh('front_sight_post', sightBaseGeo, matSteel);
    sightBase.position.set(0, L.rBell * 0.94, bLen * 0.935);
    recoilPivot.add(sightBase);
    sightBaseGeo.dispose();

    const sightBeadGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    const sightBead = makeMesh('front_sight_bead', sightBeadGeo, matBrass);
    sightBead.position.set(0, L.rBell * 0.94 + 0.013 * S, bLen * 0.935);
    recoilPivot.add(sightBead);
    sightBeadGeo.dispose();

    // 5. Hero Flintlock Mechanism on +X Side (Visible in Front 3/4 View)
    const lockPts = [
        [-0.068 * S, -0.016 * S], [0.042 * S, -0.018 * S],
        [0.072 * S, -0.004 * S], [0.064 * S, 0.018 * S],
        [0.018 * S, 0.022 * S], [-0.044 * S, 0.016 * S], [-0.076 * S, 0.002 * S]
    ];
    const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lockPts, 0.010 * S, 0.003 * S, {
        axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.14);
    const lockPlate = markNamedPart(makeMesh('flintlock_plate', lockPlateGeo, matSteel));
    lockPlate.position.set(L.lockX, L.barrelY - 0.020 * S, L.breechZ + 0.042 * S);
    animGroup.add(lockPlate);
    lockPlateGeo.dispose();

    // Brass Flash Pan + Frizzen Steel Battery + Feather Spring
    const panGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.014 * S, 0.028 * S, 0.004 * S, 2, 2.4), 0.14);
    const flashPan = markNamedPart(makeMesh('flintlock_flashpan', panGeo, matBrass));
    flashPan.position.set(L.lockX + 0.011 * S, L.barrelY - 0.004 * S, L.breechZ + 0.078 * S);
    animGroup.add(flashPan);
    panGeo.dispose();

    // Energy Core Pivot inside the Flashpan (Smoldering Primer / Arcane Ember)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.lockX + 0.014 * S, L.barrelY + 0.005 * S, L.breechZ + 0.078 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    corePivot.add(makeMesh('flashpan_ember_core', emberGeo, matEmber, false));
    emberGeo.dispose();

    // L-Shaped Frizzen Battery ahead of flashpan
    const frizzenPts = [
        [-0.012 * S, -0.004 * S], [0.012 * S, -0.004 * S],
        [0.014 * S, 0.036 * S], [0.003 * S, 0.046 * S],
        [-0.005 * S, 0.038 * S], [-0.002 * S, 0.008 * S], [-0.012 * S, 0.006 * S]
    ];
    const frizzenGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frizzenPts, 0.014 * S, 0.0025 * S, {
        axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2
    }), 0.14);
    const frizzen = markNamedPart(makeMesh('flintlock_frizzen', frizzenGeo, matSteel));
    frizzen.position.set(L.lockX + 0.012 * S, L.barrelY + 0.004 * S, L.breechZ + 0.098 * S);
    animGroup.add(frizzen);
    frizzenGeo.dispose();

    // Articulated S-Curved Flintlock Hammer (Cock) on hammer_pivot
    const hammerPivot = markNamedPart(mountPivotAtLocal('hammer_pivot', animGroup, [L.lockX + 0.010 * S, L.barrelY - 0.018 * S, L.breechZ + 0.026 * S], {
        role: 'flintlock_hammer', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 28] }
    }));
    const hammerPts = [
        [-0.014 * S, -0.012 * S], [0.014 * S, -0.010 * S],
        [0.008 * S, 0.018 * S], [0.022 * S, 0.042 * S],
        [0.014 * S, 0.056 * S], [-0.004 * S, 0.046 * S],
        [-0.016 * S, 0.024 * S]
    ];
    const hammerNeckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hammerPts, 0.012 * S, 0.003 * S, {
        axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
    }), 0.14);
    hammerPivot.add(makeMesh('flintlock_hammer_cock', hammerNeckGeo, matSteel));
    hammerNeckGeo.dispose();

    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, 0.024 * S, 0.004 * S, 2, 2.4), 0.14);
    const jawMesh = makeMesh('flintlock_flint_jaws', jawGeo, matBrass);
    jawMesh.position.set(0.002 * S, 0.044 * S, 0.018 * S);
    hammerPivot.add(jawMesh);
    jawGeo.dispose();

    const flintGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
    const flintMesh = makeMesh('flintlock_flint_stone', flintGeo, matFlint);
    flintMesh.scale.set(0.85, 0.65, 1.35);
    flintMesh.position.set(0.002 * S, 0.044 * S, 0.028 * S);
    hammerPivot.add(flintMesh);
    flintGeo.dispose();

    const screwGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.005 * S, 0], [0.005 * S, 0.014 * S], [0.010 * S, 0.018 * S], [0.008 * S, 0.025 * S], [0, 0.025 * S]
    ], 10), 0.14);
    const thumbScrew = makeMesh('flintlock_jaw_screw', screwGeo, matBrass);
    thumbScrew.position.set(0.002 * S, 0.050 * S, 0.016 * S);
    hammerPivot.add(thumbScrew);
    screwGeo.dispose();

    // 6. Ornate Brass Sideplate & Domed Rivets on -X Side (Back 3/4 Polish)
    const sidePlatePts = [
        [-0.062 * S, -0.012 * S], [0.056 * S, -0.014 * S],
        [0.068 * S, 0.002 * S], [0.046 * S, 0.016 * S],
        [-0.042 * S, 0.014 * S], [-0.070 * S, 0.000 * S]
    ];
    const sidePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sidePlatePts, 0.009 * S, 0.003 * S, {
        axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.14);
    const sidePlate = markNamedPart(makeMesh('brass_serpent_sideplate', sidePlateGeo, matBrass));
    sidePlate.position.set(-L.lockX, L.barrelY - 0.020 * S, L.breechZ + 0.042 * S);
    animGroup.add(sidePlate);
    sidePlateGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    const rivetPositions = [
        [L.lockX + 0.005 * S, L.barrelY - 0.020 * S, L.breechZ - 0.005 * S],
        [L.lockX + 0.005 * S, L.barrelY - 0.022 * S, L.breechZ + 0.088 * S],
        [-L.lockX - 0.005 * S, L.barrelY - 0.020 * S, L.breechZ - 0.005 * S],
        [-L.lockX - 0.005 * S, L.barrelY - 0.022 * S, L.breechZ + 0.088 * S],
        [0, L.buttY + 0.048 * S, L.buttZ + 0.002 * S],
        [0, L.buttY - 0.054 * S, L.buttZ + 0.002 * S]
    ];
    for (let i = 0; i < rivetPositions.length; i++) {
        const riv = makeMesh(`hardware_rivet_${i + 1}`, rivetGeo, i < 2 ? matBrass : matSteel);
        riv.position.set(rivetPositions[i][0], rivetPositions[i][1], rivetPositions[i][2]);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 7. Structure Knob: Under-Barrel Brass-Tipped Ramrod, Thimbles, Sling Swivels & Skinned Lanyard Tassel
    if (hasRamrodAndSwivel) {
        const ramLen = bLen * 0.64;
        const ramGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rRamrod * 0.85, 0], [L.rRamrod * 0.90, ramLen * 0.84],
            [L.rRamrod * 1.48, ramLen * 0.90], [L.rRamrod * 1.56, ramLen * 0.98],
            [L.rRamrod * 1.15, ramLen], [0, ramLen]
        ], 12), 0.14);
        const ramrod = markNamedPart(makeMesh('underbarrel_ramrod', ramGeo, matBrass));
        ramrod.rotation.x = Math.PI * 0.5;
        ramrod.position.set(0, L.forendY - 0.022 * S, L.breechZ + 0.072 * S);
        animGroup.add(ramrod);
        ramGeo.dispose();

        const thimbleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.012 * S], [L.rRamrod * 1.65, -0.012 * S],
            [L.rRamrod * 1.75, 0], [L.rRamrod * 1.65, 0.012 * S], [0, 0.012 * S]
        ], 12), 0.14);
        for (let i = 0; i < 2; i++) {
            const th = makeMesh(`ramrod_thimble_${i + 1}`, thimbleGeo, matSteel);
            th.rotation.x = Math.PI * 0.5;
            th.position.set(0, L.forendY - 0.022 * S, L.breechZ + bLen * (0.34 + i * 0.22));
            animGroup.add(th);
        }
        thimbleGeo.dispose();

        const swivelRingGeo = new THREE.TorusGeometry(0.017 * S, 0.0048 * S, 6, 12);
        const swivelBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.018 * S, 0.020 * S, 0.003 * S, 2, 2.4), 0.12);
        const swivelAnchors = [
            { tag: 'rear', pos: [0, L.buttY - 0.036 * S, L.buttZ + 0.082 * S] },
            { tag: 'front', pos: [0, L.forendY - 0.034 * S, L.breechZ + bLen * 0.52] }
        ];
        for (const sw of swivelAnchors) {
            const sBase = makeMesh(`sling_swivel_lug_${sw.tag}`, swivelBaseGeo, matBrass);
            sBase.position.set(sw.pos[0], sw.pos[1] + 0.008 * S, sw.pos[2]);
            animGroup.add(sBase);

            const sRing = makeMesh(`sling_swivel_ring_${sw.tag}`, swivelRingGeo, matBrass);
            sRing.position.set(sw.pos[0], sw.pos[1] - 0.008 * S, sw.pos[2]);
            sRing.rotation.y = Math.PI * 0.5;
            animGroup.add(sRing);
        }
        swivelRingGeo.dispose();
        swivelBaseGeo.dispose();

        // Skinned Pirate Lanyard Ribbon hanging <= 0.14m from Rear Swivel Ring
        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.buttY - 0.056 * S, L.buttZ + 0.082 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-42, 42], z: [-42, 42] }
        }));
        const tassel = makeSkinnedTube('stock_lanyard_tassel', [
            [0, 0, 0], [0.008 * S, -0.062 * S, -0.010 * S], [0.014 * S, -0.132 * S, -0.018 * S]
        ], [0.013 * S, 0.020 * S, 0.007 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 8. Standard Handheld Firearm Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.forendY - 0.012 * S, L.breechZ + bLen * 0.34], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_blunderbuss_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
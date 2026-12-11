// Asset: repeating_magazine_crossbow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi repeating magazine crossbow with recurve prod, cam pulleys, and prismatic cocking slide.
// Pivot: grip-center [0,0,0] | Forward: +Z | Zero-obstruction bore corridor | Rig: handheld_showcase

export const meta = {
    id: 'repeating_magazine_crossbow',
    name: 'Repeating Magazine Crossbow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.60, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed', 'recoil_slide', 'repeating_magazine', 'energy_core'],
    sceneTags: ['weapon', 'crossbow', 'repeating', 'magazine', 'ranged', 'steampunk', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        prodSpan: { type: 'number', group: 'proportion', default: 0.72, min: 0.56, max: 0.88, step: 0.08 },
        railLength: { type: 'number', group: 'proportion', default: 0.70, min: 0.58, max: 0.82, step: 0.06 },
        hasTopMagazine: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Gilded Repeater', values: { rarity: 'legendary', accentColor: '', prodSpan: 0.72, railLength: 0.70, hasTopMagazine: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Hand Crossbow', values: { rarity: 'rare', accentColor: '', prodSpan: 0.56, railLength: 0.58, hasTopMagazine: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Heavy Arbalest', values: { rarity: 'legendary', accentColor: '', prodSpan: 0.88, railLength: 0.82, hasTopMagazine: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arcane Runebolt', values: { rarity: 'epic', accentColor: '#00E5FF', prodSpan: 0.76, railLength: 0.72, hasTopMagazine: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide-Limb Hunter', values: { rarity: 'epic', accentColor: '#FF9E2C', prodSpan: 0.84, railLength: 0.64, hasTopMagazine: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['crossbow_bolt_bundle', 'leather_bolt_quiver', 'ranger_bandolier_pack', 'clockwork_hand_cannon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const prodSpan = clamp(options.prodSpan, 0.56, 0.88, 0.72);
    const railLength = clamp(options.railLength, 0.58, 0.82, 0.70);
    const hasTopMagazine = options.hasTopMagazine !== undefined ? Boolean(options.hasTopMagazine) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, prodSpan, railLength, hasTopMagazine, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#8B5E3C', darkWood: '#5A3A22', steel: '#B4C0CC', core: '#323842', brass: '#B69A64', grip: '#4A3222', cloth: '#2F6FD6', glow: '#2F81F7' },
        epic: { wood: '#6A4A3A', darkWood: '#422E28', steel: '#A8B4C8', core: '#272B36', brass: '#9E7BB5', grip: '#3A2838', cloth: '#A371F7', glow: '#A371F7' },
        legendary: { wood: '#9C6B3F', darkWood: '#6E4726', steel: '#C2CDD8', core: '#2E343E', brass: '#D4A24C', grip: '#5A3A22', cloth: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        railLen: railLength * S,
        muzzleZ: railLength * S,
        stockLen: 0.29 * S,
        receiverW: 0.088 * S,
        receiverH: 0.086 * S,
        receiverY: 0.095 * S,
        boreY: 0.156 * S,
        riserZ: (railLength - 0.055) * S,
        prodHalfSpan: prodSpan * 0.5 * S,
        tipZ: (railLength - 0.21) * S,
        slideZ: 0.21 * S,
        slideStroke: 0.13 * S,
        rGrip: 0.024 * S,
        rCam: 0.036 * S,
        rBolt: 0.0085 * S,
        rCore: 0.026 * S,
        magLen: 0.25 * S,
        magW: 0.074 * S,
        magH: 0.135 * S,
        magZ: 0.23 * S,
        opticY: hasTopMagazine ? (0.156 + 0.168) * S : (0.156 + 0.044) * S,
        hasTopMagazine
    });

    const matWood = makeMat('mat_xbow_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matDarkWood = makeMat('mat_xbow_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matSteel = makeMat('mat_xbow_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matCore = makeMat('mat_xbow_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80 });
    const matBrass = makeMat('mat_xbow_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matGrip = makeMat('mat_xbow_grip', 'secondary_trim', { color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_xbow_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_xbow_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_xbow_wood) matByName.mat_xbow_wood.color.set(p.wood);
        if (matByName.mat_xbow_dark_wood) matByName.mat_xbow_dark_wood.color.set(p.darkWood);
        if (matByName.mat_xbow_steel) matByName.mat_xbow_steel.color.set(p.steel);
        if (matByName.mat_xbow_brass) matByName.mat_xbow_brass.color.set(p.brass);
        if (matByName.mat_xbow_cloth) matByName.mat_xbow_cloth.color.set(p.cloth);
        if (matByName.mat_xbow_gem) {
            matByName.mat_xbow_gem.color.set(g);
            setDayEmissive(matByName.mat_xbow_gem, g, 0.32);
            setNightEmissive(matByName.mat_xbow_gem, g, 1.5);
        }
    });

    // 1. Ergonomic Pistol Grip strictly centered at [0, 0, 0] + Trigger Assembly
    const gripGroup = markNamedPart(K.makeGroup('xbow_pistol_grip'));
    const gripShaftGeo = makeLatheProfile([
        [0, -0.072 * S], [L.rGrip * 1.18, -0.068 * S], [L.rGrip * 1.24, -0.045 * S],
        [L.rGrip * 0.96, 0], [L.rGrip * 1.06, 0.052 * S], [L.rGrip * 1.16, 0.074 * S], [0, 0.078 * S]
    ], 14, [0.92, 1.0, 1.22]);
    const gripShaft = makeMesh('xbow_grip_shaft', gripShaftGeo, matGrip);
    gripShaft.rotation.x = -0.22;
    gripGroup.add(gripShaft);
    gripShaftGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.06, -0.052 * S, 0.048 * S, {
        turns: 3.5, width: 0.016 * S, thickness: 0.005 * S, embed: 0.002 * S, profile: 'strap'
    });
    const gripWrap = makeMesh('xbow_grip_wrap', wrapGeo, matDarkWood);
    gripWrap.rotation.x = -0.22;
    gripWrap.scale.set(0.92, 1.0, 1.22);
    gripGroup.add(gripWrap);
    wrapGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.028 * S, 0.070 * S, 0.009 * S, 2, 2.5));
    const gripPommel = makeMesh('xbow_grip_pommel', pommelGeo, matBrass);
    gripPommel.position.set(0, -0.076 * S, -0.016 * S);
    gripPommel.rotation.x = -0.22;
    gripGroup.add(gripPommel);
    pommelGeo.dispose();
    animGroup.add(gripGroup);

    const trigGuardGeo = makeTaperedTube([
        [0, 0.056 * S, 0.015 * S], [0, -0.008 * S, 0.032 * S],
        [0, -0.014 * S, 0.088 * S], [0, 0.058 * S, 0.112 * S]
    ], 0.0085 * S, 16, 8, { profile: 'strap', aspect: 1.8 });
    animGroup.add(markNamedPart(makeMesh('xbow_trigger_guard', trigGuardGeo, matBrass)));
    trigGuardGeo.dispose();

    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.032 * S], [0.014 * S, 0.024 * S], [0.010 * S, -0.016 * S], [-0.006 * S, -0.012 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S }));
    const trigMesh = makeMesh('xbow_trigger', trigGeo, matSteel);
    trigMesh.position.set(0, 0.028 * S, 0.056 * S);
    animGroup.add(trigMesh);
    trigGeo.dispose();

    // 2. Sculpted Shoulder Stock (z < 0)
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.stockLen, -0.042 * S], [-0.03 * S, 0.024 * S], [0.02 * S, 0.030 * S],
        [0.02 * S, 0.086 * S], [-0.08 * S, 0.082 * S], [-0.17 * S, 0.096 * S], [-L.stockLen, 0.086 * S]
    ], L.receiverW * 0.76, 0.012 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.10);
    const stockMesh = markNamedPart(makeMesh('xbow_shoulder_stock', stockGeo, matWood));
    stockMesh.position.set(0, 0.042 * S, 0);
    animGroup.add(stockMesh);
    stockGeo.dispose();

    const buttGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.84, 0.142 * S, 0.032 * S, 0.010 * S, 2, 2.5));
    const buttPlate = markNamedPart(makeMesh('xbow_buttplate', buttGeo, matBrass));
    buttPlate.position.set(0, 0.064 * S, -L.stockLen - 0.004 * S);
    animGroup.add(buttPlate);
    buttGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.86, 0.026 * S, 0.13 * S, 0.010 * S, 2, 2.5));
    const cheekRest = makeMesh('xbow_cheek_rest', cheekGeo, matGrip);
    cheekRest.position.set(0, 0.136 * S, -0.17 * S);
    animGroup.add(cheekRest);
    cheekGeo.dispose();

    // 3. Main Receiver & Tiller Spine (+Z up to muzzleZ, below boreY)
    const tillerLen = L.railLen + 0.02 * S;
    const tillerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, L.receiverH, tillerLen, 0.016 * S, 2, 2.55));
    const tillerMesh = markNamedPart(makeMesh('xbow_receiver_tiller', tillerGeo, matWood));
    tillerMesh.position.set(0, L.receiverY, tillerLen * 0.5 - 0.02 * S);
    animGroup.add(tillerMesh);
    tillerGeo.dispose();

    // Side Recessed Steel Receiver Plates (non-coplanar, proud of wood sides)
    for (const sx of [-1, 1]) {
        const face = sx > 0 ? '+x' : '-x';
        const plateGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.018 * S, 0.056 * S, 0.34 * S, 0.008 * S, 0.007 * S, 0.003 * S, { upAxis: face }));
        const plate = makeMesh(`xbow_side_plate_${sx > 0 ? 'l' : 'r'}`, plateGeo, matCore);
        plate.position.set(sx * (L.receiverW * 0.5 + 0.004 * S), L.receiverY + 0.006 * S, 0.20 * S);
        animGroup.add(plate);
        plateGeo.dispose();
    }

    // Twin Steel Flight Rail Cheeks framing the bolt channel along boreY (leaving center groove open!)
    const railCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.026 * S, L.railLen - 0.02 * S, 0.006 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`xbow_flight_rail_${sx > 0 ? 'l' : 'r'}`, railCheekGeo, matSteel);
        cheek.position.set(sx * 0.028 * S, L.boreY - 0.008 * S, (L.railLen - 0.02 * S) * 0.5 + 0.02 * S);
        animGroup.add(cheek);
    }
    railCheekGeo.dispose();

    // Under-barrel Sculpted Foregrip (offhand anchor)
    const foregripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.165 * S, 0.014 * S, 2, 2.45));
    const foregrip = markNamedPart(makeMesh('xbow_foregrip', foregripGeo, matDarkWood));
    foregrip.position.set(0, 0.048 * S, 0.34 * S);
    animGroup.add(foregrip);
    foregripGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ribGeo = makeRoundedBox(0.076 * S, 0.012 * S, 0.016 * S, 0.004 * S, 2, 2.3);
        const rib = makeMesh(`xbow_foregrip_rib_${i}`, ribGeo, matBrass);
        rib.position.set(0, 0.042 * S, (0.29 + i * 0.05) * S);
        animGroup.add(rib);
        ribGeo.dispose();
    }

    // 4. Front Riser, Twin Sight Ears (clear of x=0 bore), and Under-Bore Foot Stirrup
    const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.072 * S, 0.088 * S, 0.016 * S, 2, 2.5));
    const riserMesh = markNamedPart(makeMesh('xbow_front_riser', riserGeo, matCore));
    riserMesh.position.set(0, 0.102 * S, L.riserZ);
    animGroup.add(riserMesh);
    riserGeo.dispose();

    const riserCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.156 * S, 0.032 * S, 0.098 * S, 0.009 * S, 2, 2.4));
    const riserCollar = makeMesh('xbow_riser_collar', riserCollarGeo, matBrass);
    riserCollar.position.set(0, 0.102 * S, L.riserZ);
    animGroup.add(riserCollar);
    riserCollarGeo.dispose();

    // Twin Front Sight Ears (strictly outside x=0 bore corridor) + Night Luminous Pips
    const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, 0], [0.024 * S, 0], [0.014 * S, 0.046 * S], [-0.012 * S, 0.038 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S }));
    const pipGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const ear = makeMesh(`xbow_front_sight_${sx > 0 ? 'l' : 'r'}`, earGeo, matSteel);
        ear.position.set(sx * 0.042 * S, L.boreY - 0.002 * S, L.muzzleZ - 0.032 * S);
        animGroup.add(ear);
        const pip = makeMesh(`xbow_sight_pip_${sx > 0 ? 'l' : 'r'}`, pipGeo, matGem, false);
        pip.position.set(sx * 0.042 * S, L.boreY + 0.036 * S, L.muzzleZ - 0.030 * S);
        animGroup.add(pip);
    }
    earGeo.dispose();
    pipGeo.dispose();

    // Foot Stirrup strictly BELOW boreY (drops down-forward so bore corridor stays 100% clear)
    const stirrupGeo = makeTaperedTube([
        [-0.056 * S, 0.072 * S, L.riserZ + 0.012 * S],
        [-0.068 * S, 0.016 * S, L.muzzleZ + 0.036 * S],
        [0, -0.006 * S, L.muzzleZ + 0.064 * S],
        [0.068 * S, 0.016 * S, L.muzzleZ + 0.036 * S],
        [0.056 * S, 0.072 * S, L.riserZ + 0.012 * S]
    ], 0.011 * S, 20, 8, { profile: 'strap', aspect: 1.45 });
    animGroup.add(markNamedPart(makeMesh('xbow_foot_stirrup', stirrupGeo, matSteel)));
    stirrupGeo.dispose();

    // 5. Swept Recurve Bow Prod Limbs + Twin Compound Cam Pulleys
    const camGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S], [L.rCam, -0.014 * S], [L.rCam * 1.06, -0.009 * S],
        [L.rCam * 0.78, 0], [L.rCam * 1.06, 0.009 * S], [L.rCam, 0.014 * S], [0, 0.014 * S]
    ], 16));
    const axleGeo = makeLatheProfile([[0, -0.024 * S], [0.009 * S, -0.024 * S], [0.009 * S, 0.024 * S], [0, 0.024 * S]], 10);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const limbPts = [
            [sx * 0.055 * S, 0.112 * S, L.riserZ],
            [sx * (L.prodHalfSpan * 0.42), 0.122 * S, L.riserZ - 0.012 * S],
            [sx * (L.prodHalfSpan * 0.78), 0.138 * S, L.riserZ - 0.078 * S],
            [sx * L.prodHalfSpan, L.boreY - 0.006 * S, L.tipZ]
        ];
        const limbGeo = bakeConvexEdgeHighlight(makeTaperedTube(limbPts, [0.032 * S, 0.028 * S, 0.022 * S, 0.016 * S], 18, 10, {
            profile: 'strap', aspect: 0.48, normalHint: [0, 1, 0]
        }), 0.12);
        animGroup.add(markNamedPart(makeMesh(`xbow_prod_limb_${tag}`, limbGeo, matSteel)));
        limbGeo.dispose();

        // Limb Band Accent
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.044 * S, 0.036 * S, 0.007 * S, 2, 2.3));
        const band = makeMesh(`xbow_limb_band_${tag}`, bandGeo, matBrass);
        band.position.set(sx * (L.prodHalfSpan * 0.46), 0.124 * S, L.riserZ - 0.018 * S);
        band.rotation.y = sx * -0.24;
        animGroup.add(band);
        bandGeo.dispose();

        // Compound Cam Pulley at Limb Tip
        const cam = markNamedPart(makeMesh(`xbow_cam_pulley_${tag}`, camGeo, matBrass));
        cam.position.set(sx * L.prodHalfSpan, L.boreY, L.tipZ);
        animGroup.add(cam);

        const axle = makeMesh(`xbow_cam_axle_${tag}`, axleGeo, matCore);
        axle.position.set(sx * L.prodHalfSpan, L.boreY, L.tipZ);
        animGroup.add(axle);
    }
    camGeo.dispose();
    axleGeo.dispose();

    // 6. Prismatic Recoil / Cocking Slide Pivot (-Z backward stroke) + Chambered Bolt + Bowstring
    const slidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.boreY, L.slideZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.slideStroke, 0] }, defaultOpenRatio: 0
    }));
    const slideHost = makeOffsetGroup(slidePivot, 'slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const sledGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.030 * S, 0.088 * S, 0.008 * S, 2, 2.4));
    const sledMesh = makeMesh('xbow_cocking_sled', sledGeo, matCore);
    sledMesh.position.set(0, -0.006 * S, 0);
    slideHost.add(sledMesh);
    sledGeo.dispose();

    const knobGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.018 * S, 0.018 * S], [0.014 * S, 0.032 * S], [0, 0.034 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const knob = makeMesh(`xbow_cocking_knob_${sx > 0 ? 'l' : 'r'}`, knobGeo, matBrass);
        knob.position.set(sx * 0.044 * S, -0.006 * S, -0.012 * S);
        knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        slideHost.add(knob);
    }
    knobGeo.dispose();

    // Chambered Bolt on Slide
    const boltLen = 0.30 * S;
    const boltShaftGeo = makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, boltLen], [0, boltLen]
    ], 10);
    const boltTipGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rBolt * 2.1, 0.012 * S], [0, 0.056 * S]
    ], 4)));
    const boltShaft = makeMesh('xbow_chamber_bolt_shaft', boltShaftGeo, matDarkWood);
    boltShaft.rotation.x = Math.PI * 0.5;
    boltShaft.position.set(0, 0.002 * S, -0.02 * S);
    slideHost.add(boltShaft);

    const boltTip = makeMesh('xbow_chamber_bolt_tip', boltTipGeo, matSteel);
    boltTip.rotation.x = Math.PI * 0.5;
    boltTip.position.set(0, 0.002 * S, boltLen - 0.02 * S);
    slideHost.add(boltTip);

    // Taut Bowstrings connecting limb tip cams to cocking sled
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `xbow_bowstring_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.prodHalfSpan, L.boreY, L.tipZ],
            [sx * 0.028 * S, L.boreY, L.slideZ - 0.022 * S],
            0.0038 * S, matCloth, { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
        );
    }

    // 7. Energy Core Pivot (recessed brass heart under riser, localized night glow)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0.095 * S, L.riserZ + 0.036 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    corePivot.add(makeMesh('xbow_energy_core', coreGeo, matGem, false));
    coreGeo.dispose();

    // 8. Top Repeating Bolt Magazine (Structure Knob)
    let decalHost = tillerMesh;
    let decalSize = [0.056 * S, 0.056 * S];
    let decalOffsetUV = [0.02 * S, 0];

    if (L.hasTopMagazine) {
        const magGroup = markNamedPart(K.makeGroup('xbow_repeating_magazine'));
        const magY = L.boreY + L.magH * 0.5 + 0.020 * S;

        const magBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.magW, L.magH, L.magLen, 0.012 * S, 2, 2.5));
        const magBody = makeMesh('xbow_mag_housing', magBodyGeo, matWood);
        magBody.position.set(0, magY, L.magZ);
        magGroup.add(magBody);
        magBodyGeo.dispose();

        // Recessed Brass Side Viewing Frames exposing stacked bolts
        for (const sx of [-1, 1]) {
            const winGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.014 * S, L.magH * 0.70, L.magLen * 0.72, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: sx > 0 ? '+x' : '-x' }));
            const winFrame = makeMesh(`xbow_mag_window_${sx > 0 ? 'l' : 'r'}`, winGeo, matBrass);
            winFrame.position.set(sx * (L.magW * 0.5 + 0.003 * S), magY, L.magZ);
            magGroup.add(winFrame);
            winGeo.dispose();
        }

        // Stacked Repeating Bolts visible inside magazine slot
        const stackBoltGeo = makeLatheProfile([[0, 0], [L.rBolt * 0.95, 0], [L.rBolt * 0.95, L.magLen * 0.88], [0, L.magLen * 0.88]], 8);
        for (let i = 0; i < 4; i++) {
            const by = L.boreY + 0.036 * S + i * 0.024 * S;
            const sb = makeMesh(`xbow_mag_bolt_${i}`, stackBoltGeo, i % 2 === 0 ? matSteel : matBrass);
            sb.rotation.x = Math.PI * 0.5;
            sb.position.set(0, by, L.magZ - L.magLen * 0.44);
            magGroup.add(sb);
        }
        stackBoltGeo.dispose();

        // Top Weighted Follower Lid + Brass Tension Knob
        const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.magW * 1.12, 0.026 * S, L.magLen * 1.06, 0.009 * S, 2, 2.5));
        const lidMesh = makeMesh('xbow_mag_lid', lidGeo, matBrass);
        lidMesh.position.set(0, magY + L.magH * 0.5 + 0.008 * S, L.magZ);
        magGroup.add(lidMesh);
        lidGeo.dispose();

        // Asymmetric Right-Side Manual Repeating Lever + Ratchet Pivot
        const leverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.095 * S, -0.012 * S], [0.065 * S, -0.012 * S], [0.085 * S, 0.018 * S],
            [0.055 * S, 0.032 * S], [-0.085 * S, 0.016 * S]
        ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S }));
        const leverMesh = markNamedPart(makeMesh('xbow_repeat_lever', leverGeo, matSteel));
        leverMesh.position.set(-L.magW * 0.5 - 0.014 * S, magY - 0.018 * S, L.magZ - 0.02 * S);
        leverMesh.rotation.x = -0.18;
        magGroup.add(leverMesh);
        leverGeo.dispose();

        const leverCapGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.024 * S], [0, 0.026 * S]], 10);
        const leverCap = makeMesh('xbow_lever_pivot_cap', leverCapGeo, matBrass);
        leverCap.rotation.z = Math.PI * 0.5;
        leverCap.position.set(-L.magW * 0.5 - 0.012 * S, magY - 0.018 * S, L.magZ + 0.035 * S);
        magGroup.add(leverCap);
        leverCapGeo.dispose();

        animGroup.add(magGroup);
        decalHost = magBody;
        decalSize = [0.068 * S, 0.068 * S];
        decalOffsetUV = [0, 0];
    } else {
        // Low-Profile Open Rail Rear Sight Bridge
        const rearSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.032 * S, 0.044 * S, 0.008 * S, 2, 2.4));
        const rearSight = makeMesh('xbow_rear_sight_bridge', rearSightGeo, matBrass);
        rearSight.position.set(0, L.boreY + 0.024 * S, 0.05 * S);
        animGroup.add(rearSight);
        rearSightGeo.dispose();
    }

    boltShaftGeo.dispose();
    boltTipGeo.dispose();

    // 9. 256px Guild Crest & Shot-Counter Decal
    const crestMat = makeCanvasDecal('mat_xbow_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.78, h * 0.52);
        ctx2d.lineTo(w * 0.5, h * 0.42);
        ctx2d.lineTo(w * 0.22, h * 0.52);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText(L.hasTopMagazine ? 'MK-IV' : 'MK-I', w * 0.5, h * 0.80, w * 0.76);
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('xbow_guild_emblem', decalHost, crestMat, decalSize, {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: decalOffsetUV, parent: animGroup
    });

    // 10. Strongly-Bound Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, 0.048 * S, 0.34 * S], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.boreY, L.muzzleZ + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.opticY, 0.06 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_xbow_body', type: 'box', parentNode: animGroup,
        center: [0, 0.11 * S, (L.railLen - L.stockLen) * 0.5],
        halfExtents: [0.065 * S, (L.hasTopMagazine ? 0.19 : 0.12) * S, (L.railLen + L.stockLen) * 0.52],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_xbow_prod', type: 'box', parentNode: animGroup,
        center: [0, 0.13 * S, (L.riserZ + L.tipZ) * 0.5],
        halfExtents: [L.prodHalfSpan + 0.04 * S, 0.048 * S, 0.12 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
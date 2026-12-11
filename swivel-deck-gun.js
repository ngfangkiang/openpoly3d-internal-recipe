// Asset: swivel_deck_gun | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Maritime swivel deck gun on a timber ship-deck plinth with 360° yaw, elevation pitch, and prismatic barrel recoil.
export const meta = {
    id: 'swivel_deck_gun',
    name: 'Swivel Deck Gun',
    pack: 'pirate_cove',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_turret', 'naval_artillery', 'night_lantern'],
    sceneTags: ['pirate', 'cannon', 'swivel_gun', 'turret', 'naval', 'maritime', 'deck', 'artillery', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'blackbeard_iron', options: ['blackbeard_iron', 'royal_brass', 'corsair_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.10, min: 0.85, max: 1.35, step: 0.05 },
        hasGunShield: { type: 'boolean', group: 'structure', default: true },
        hasAmmoCrate: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Blackbeard Deck Gun', values: { colorway: 'blackbeard_iron', accentColor: '', barrelLength: 1.10, hasGunShield: true, hasAmmoCrate: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Rail Swivel', values: { colorway: 'corsair_teal', accentColor: '', barrelLength: 0.85, hasGunShield: false, hasAmmoCrate: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Heavy Culvern', values: { colorway: 'royal_brass', accentColor: '', barrelLength: 1.35, hasGunShield: true, hasAmmoCrate: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Watch Deck Gun', values: { colorway: 'blackbeard_iron', accentColor: '#FF9E2C', barrelLength: 1.15, hasGunShield: true, hasAmmoCrate: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Breech Brass Gun', values: { colorway: 'royal_brass', accentColor: '#00E5FF', barrelLength: 1.25, hasGunShield: false, hasAmmoCrate: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['pirate_powder_keg', 'ship_helm_wheel', 'harbor_signal_lantern', 'pirate_cannonball_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['blackbeard_iron', 'royal_brass', 'corsair_teal'], 'blackbeard_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.85, 1.35, 1.10);
    const hasGunShield = options.hasGunShield !== undefined ? Boolean(options.hasGunShield) : true;
    const hasAmmoCrate = options.hasAmmoCrate !== undefined ? Boolean(options.hasAmmoCrate) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasGunShield, hasAmmoCrate, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        blackbeard_iron: { barrel: '#353C46', iron: '#2A3038', brass: '#D4A24C', deck: '#8C5E36', darkWood: '#5A381E', shield: '#3E4752', rope: '#C9A875', glow: '#FF9E2C' },
        royal_brass: { barrel: '#9E7838', iron: '#343B46', brass: '#E8BC5E', deck: '#9C6B3F', darkWood: '#643E20', shield: '#2A4266', rope: '#D4B684', glow: '#FFBE42' },
        corsair_teal: { barrel: '#3B545A', iron: '#283338', brass: '#CFA052', deck: '#7E5634', darkWood: '#4E321C', shield: '#2A6368', rope: '#C4A578', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.blackbeard_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 1.48 * S,
        plinthH: 0.14 * S,
        plinthD: 1.48 * S,
        pedestalH: 0.70 * S,
        rPedestalBot: 0.28 * S,
        rPedestalTop: 0.17 * S,
        rSlew: 0.21 * S,
        yawY: 0.84 * S,
        trunnionRelY: 0.30 * S,
        yokeHalfW: 0.16 * S,
        barrelLen: barrelLength * S,
        rBarrelBreech: 0.115 * S,
        rBarrelMuzzle: 0.088 * S,
        breechBackZ: -0.30 * S,
        muzzleZ: (barrelLength - 0.30) * S,
        recoilStroke: 0.14 * S,
        rShot: 0.068 * S,
        rKeg: 0.14 * S,
        rWheel: 0.11 * S
    });

    const matDeck = makeMat('mat_gun_deck_wood', 'wood_natural', {
        color: pal.deck, roughness: 0.78, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matDarkWood = makeMat('mat_gun_dark_wood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matRope = makeMat('mat_gun_hemp_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.90, metalness: 0.02, microKind: 'woven_basket'
    });
    const matIron = makeMat('mat_gun_cast_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: 'subtle'
    });
    const matSlew = makeMat('mat_gun_slew_ring', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matBarrel = makeMat('mat_gun_barrel', 'primary_surface', {
        color: pal.barrel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matShield = makeMat('mat_gun_shield', 'primary_surface', {
        color: pal.shield, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.85, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_gun_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_gun_lantern_glass', 'glass_clear', {
        color: '#CFEAF5', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_gun_ember_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.blackbeard_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gun_deck_wood) matByName.mat_gun_deck_wood.color.set(p.deck);
        if (matByName.mat_gun_dark_wood) matByName.mat_gun_dark_wood.color.set(p.darkWood);
        if (matByName.mat_gun_hemp_rope) matByName.mat_gun_hemp_rope.color.set(p.rope);
        if (matByName.mat_gun_cast_iron) matByName.mat_gun_cast_iron.color.set(p.iron);
        if (matByName.mat_gun_slew_ring) matByName.mat_gun_slew_ring.color.set(p.iron);
        if (matByName.mat_gun_barrel) matByName.mat_gun_barrel.color.set(p.barrel);
        if (matByName.mat_gun_shield) matByName.mat_gun_shield.color.set(p.shield);
        if (matByName.mat_gun_brass) matByName.mat_gun_brass.color.set(p.brass);
        if (matByName.mat_gun_ember_glow) {
            matByName.mat_gun_ember_glow.color.set(g);
            setDayEmissive(matByName.mat_gun_ember_glow, g, 0.30);
            setNightEmissive(matByName.mat_gun_ember_glow, g, 1.55);
        }
    });

    // 1. Static Ship-Deck Plinth & Bolted Timber Planks
    const plinthBase = markNamedPart(makeMesh('deck_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.04 * S, 2, 2.45), matDarkWood));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plankCount = 5;
    const plankW = (L.plinthW - 0.14 * S) / plankCount;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW - 0.016 * S, 0.036 * S, L.plinthD - 0.12 * S, 0.010 * S, 1, 2.5));
    for (let i = 0; i < plankCount; i++) {
        const px = -((plankCount - 1) * 0.5 - i) * plankW;
        const plank = makeMesh(`deck_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matDeck : matDarkWood);
        plank.position.set(px, L.plinthH + 0.014 * S, 0);
        plank.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const cornerPlateGeo = makeRoundedBox(0.18 * S, 0.022 * S, 0.18 * S, 0.008 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.014 * S], [0.012 * S, 0.022 * S], [0, 0.022 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cx = sx * (L.plinthW * 0.5 - 0.14 * S);
            const cz = sz * (L.plinthD * 0.5 - 0.14 * S);
            const plate = makeMesh(`deck_corner_plate_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPlateGeo, matIron);
            plate.position.set(cx, L.plinthH + 0.034 * S, cz);
            const bolt = makeMesh(`deck_corner_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(cx, L.plinthH + 0.044 * S, cz);
            animGroup.add(plate, bolt);
        }
    }
    cornerPlateGeo.dispose();

    // Brass Compass-Rose Deck Medallion (front deck +Z, clear of pedestal)
    const compassMat = makeCanvasDecal('mat_deck_compass', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: '#2B221A', primaryColor: pal.brass, accentColor: '#F4DFB0' });
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.45 });
    const deckCompassDisk = makeMesh('deck_compass_plaque', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.16 * S, 0.016 * S], [0, 0.016 * S]], 16), matBrass);
    deckCompassDisk.position.set(0, L.plinthH + 0.028 * S, 0.48 * S);
    animGroup.add(deckCompassDisk);
    mountSurfaceDecal('deck_compass_decal', deckCompassDisk, compassMat, [0.28 * S, 0.28 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 2. Heavy Tapered Naval Pedestal & Slew-Ring Collar
    const deckTopY = L.plinthH + 0.024 * S;
    const pedFlangeGeo = makeLatheProfile([
        [0, 0], [L.rPedestalBot + 0.06 * S, 0], [L.rPedestalBot + 0.06 * S, 0.05 * S],
        [L.rPedestalBot + 0.01 * S, 0.08 * S], [0, 0.08 * S]
    ], 16);
    const pedFlange = markNamedPart(makeMesh('pedestal_base_flange', pedFlangeGeo, matIron));
    pedFlange.position.set(0, deckTopY - 0.01 * S, 0);
    animGroup.add(pedFlange);

    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2 + Math.PI / 6;
        const bBolt = makeMesh(`pedestal_flange_bolt_${b + 1}`, boltGeo, matBrass);
        bBolt.position.set(Math.cos(ang) * (L.rPedestalBot + 0.025 * S), deckTopY + 0.038 * S, Math.sin(ang) * (L.rPedestalBot + 0.025 * S));
        animGroup.add(bBolt);
    }
    boltGeo.dispose();

    const pedColGeo = makeLatheProfile([
        [0, 0], [L.rPedestalBot, 0], [L.rPedestalBot * 0.88, L.pedestalH * 0.25],
        [L.rPedestalTop * 1.06, L.pedestalH * 0.72], [L.rPedestalTop, L.pedestalH * 0.88],
        [L.rSlew * 0.96, L.pedestalH * 0.96], [0, L.pedestalH * 0.96]
    ], 16);
    const pedCol = markNamedPart(makeMesh('pedestal_column', pedColGeo, matDarkWood));
    pedCol.position.set(0, deckTopY + 0.02 * S, 0);
    animGroup.add(pedCol);

    const slewRingGeo = makeLatheProfile([
        [0, -0.055 * S], [L.rSlew, -0.055 * S], [L.rSlew * 1.08, -0.02 * S],
        [L.rSlew * 1.08, 0.025 * S], [L.rSlew * 0.96, 0.045 * S], [0, 0.045 * S]
    ], 18);
    const slewRing = markNamedPart(makeMesh('pedestal_slew_ring', slewRingGeo, matSlew));
    slewRing.position.set(0, L.yawY - 0.035 * S, 0);
    animGroup.add(slewRing);

    const ribPts = [[0, 0], [0.14 * S, 0], [0.06 * S, 0.44 * S], [0, 0.46 * S]];
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.046 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.01 * S }));
    for (let r = 0; r < 4; r++) {
        const ang = (r / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rib = makeMesh(`pedestal_buttress_${r + 1}`, ribGeo, matIron);
        rib.position.set(Math.cos(ang) * (L.rPedestalTop * 0.92), deckTopY + 0.04 * S, Math.sin(ang) * (L.rPedestalTop * 0.92));
        rib.rotation.y = -ang;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Subtle Base Maritime Asymmetry: Coiled Mooring Rope & Iron Deck Cleat
    const ropeCoilGeo = new THREE.TorusGeometry(0.11 * S, 0.026 * S, 8, 16);
    ropeCoilGeo.rotateX(Math.PI * 0.5);
    const ropeCoil1 = makeMesh('deck_mooring_rope_bot', ropeCoilGeo, matRope);
    ropeCoil1.position.set(0.46 * S, deckTopY + 0.022 * S, 0.36 * S);
    const ropeCoil2 = makeMesh('deck_mooring_rope_top', ropeCoilGeo, matRope);
    ropeCoil2.position.set(0.47 * S, deckTopY + 0.056 * S, 0.35 * S);
    ropeCoil2.scale.set(0.84, 0.9, 0.84);
    animGroup.add(ropeCoil1, ropeCoil2);
    ropeCoilGeo.dispose();

    const cleatBase = makeMesh('deck_iron_cleat', makeRoundedBox(0.16 * S, 0.055 * S, 0.055 * S, 0.012 * S, 1, 2.5), matIron);
    cleatBase.position.set(-0.48 * S, deckTopY + 0.028 * S, 0.44 * S);
    cleatBase.rotation.y = 0.35;
    animGroup.add(cleatBase);

    // 3. Optional Deck-Mounted Shot Rack, Powder Keg & Harbor Lantern (strictly below L.yawY - 0.14*S!)
    if (hasAmmoCrate) {
        const rackX = -0.44 * S, rackZ = -0.40 * S;
        const shotRack = markNamedPart(makeMesh('deck_shot_rack', makeRoundedBox(0.36 * S, 0.09 * S, 0.36 * S, 0.018 * S, 2, 2.5), matDarkWood));
        shotRack.position.set(rackX, deckTopY + 0.042 * S, rackZ);
        shotRack.rotation.y = 0.12;
        animGroup.add(shotRack);

        const shotGeo = new THREE.SphereGeometry(L.rShot, 12, 10);
        const shotOffsets = [[-0.075 * S, 0.065 * S], [0.075 * S, 0.065 * S], [0, -0.075 * S]];
        for (const [si, [ox, oz]] of shotOffsets.entries()) {
            const ball = makeMesh(`deck_cannonball_${si + 1}`, shotGeo, matIron);
            ball.position.set(rackX + ox, deckTopY + 0.075 * S + L.rShot * 0.72, rackZ + oz);
            animGroup.add(ball);
        }
        const topBall = makeMesh('deck_cannonball_top', shotGeo, matIron);
        topBall.position.set(rackX, deckTopY + 0.075 * S + L.rShot * 1.92, rackZ + 0.015 * S);
        animGroup.add(topBall);
        shotGeo.dispose();

        const kegX = 0.46 * S, kegZ = -0.42 * S;
        const kegGeo = makeLatheProfile([
            [0, 0], [L.rKeg * 0.84, 0], [L.rKeg, 0.16 * S], [L.rKeg * 0.98, 0.24 * S],
            [L.rKeg * 0.84, 0.36 * S], [0, 0.36 * S]
        ], 14);
        const keg = markNamedPart(makeMesh('deck_powder_keg', kegGeo, matDeck));
        keg.position.set(kegX, deckTopY - 0.008 * S, kegZ);
        animGroup.add(keg);

        const hoopGeo = new THREE.TorusGeometry(L.rKeg * 0.96, 0.012 * S, 6, 14);
        hoopGeo.rotateX(Math.PI * 0.5);
        for (const [hi, hy] of [[1, 0.09 * S], [2, 0.27 * S]]) {
            const hoop = makeMesh(`powder_keg_hoop_${hi}`, hoopGeo, matIron);
            hoop.position.set(kegX, deckTopY + hy, kegZ);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();

        // Low-Profile Brass Harbor Lantern on short bollard (top at ~0.58*S, well below yawY 0.84*S)
        const lanX = 0.06 * S, lanZ = -0.50 * S;
        const lanPost = makeMesh('deck_lantern_post', makeRoundedBox(0.08 * S, 0.18 * S, 0.08 * S, 0.014 * S, 1, 2.5), matIron);
        lanPost.position.set(lanX, deckTopY + 0.085 * S, lanZ);
        const lanBase = makeMesh('deck_lantern_base', makeLatheProfile([[0, 0], [0.085 * S, 0], [0.075 * S, 0.04 * S], [0, 0.04 * S]], 10), matBrass);
        lanBase.position.set(lanX, deckTopY + 0.17 * S, lanZ);
        const lanGlass = makeMesh('deck_lantern_glass', makeLatheProfile([[0, 0], [0.064 * S, 0], [0.070 * S, 0.13 * S], [0, 0.13 * S]], 10), matGlass, false);
        lanGlass.position.set(lanX, deckTopY + 0.205 * S, lanZ);
        const lanCore = makeMesh('deck_lantern_flame', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
        lanCore.position.set(lanX, deckTopY + 0.265 * S, lanZ);
        const lanCap = makeMesh('deck_lantern_cap', makeLatheProfile([[0, 0], [0.092 * S, 0], [0.055 * S, 0.05 * S], [0.022 * S, 0.08 * S], [0, 0.08 * S]], 10), matBrass);
        lanCap.position.set(lanX, deckTopY + 0.33 * S, lanZ);
        animGroup.add(lanPost, lanBase, lanGlass, lanCore, lanCap);
    }

    // 4. Rotary Swivel Yoke Hierarchy: turret_yaw_pivot [Y] -> barrel_pitch_pivot [X] -> recoil_pivot [Z]
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const pintleGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rSlew * 0.86, -0.04 * S], [L.rSlew * 0.86, 0.04 * S],
        [L.rSlew * 0.68, 0.09 * S], [0, 0.09 * S]
    ], 16);
    turretYaw.add(markNamedPart(makeMesh('swivel_pintle_cap', pintleGeo, matIron)));

    const yokeBridge = makeMesh('swivel_yoke_bridge', bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2.25, 0.09 * S, 0.20 * S, 0.022 * S, 2, 2.5)), matIron);
    yokeBridge.position.set(0, 0.09 * S, 0);
    turretYaw.add(yokeBridge);

    const cheekPts = [[-0.085 * S, 0], [0.085 * S, 0], [0.072 * S, L.trunnionRelY - 0.02 * S], [0.045 * S, L.trunnionRelY + 0.04 * S], [-0.045 * S, L.trunnionRelY + 0.04 * S], [-0.072 * S, L.trunnionRelY - 0.02 * S]];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.056 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.014 * S }));
    const trunCapGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.036 * S], [0.036 * S, 0.052 * S], [0, 0.052 * S]], 12);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`swivel_yoke_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matIron);
        cheek.position.set(sgn * (L.yokeHalfW + 0.01 * S), 0.06 * S, 0);
        const cap = makeMesh(`trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, trunCapGeo, matBrass);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeHalfW + 0.034 * S), L.trunnionRelY, 0);
        turretYaw.add(cheek, cap);
    }
    cheekGeo.dispose();
    trunCapGeo.dispose();

    // Rear Brass Elevation Handwheel & Screw Bracket (Back-3/4 Focal Detail)
    makeStrutBetween('elevation_bracket_arm', [0, 0.09 * S, -0.06 * S], [0, 0.09 * S, -0.25 * S], 0.028 * S, matIron, { parent: turretYaw, embed: 0.02 * S });
    makeStrutBetween('elevation_screw_post', [0, 0.06 * S, -0.24 * S], [0, L.trunnionRelY - 0.06 * S, -0.24 * S], 0.020 * S, matBrass, { parent: turretYaw, embed: 0.02 * S });

    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.015 * S, 8, 16);
    wheelRimGeo.rotateX(Math.PI * 0.5);
    const elevWheel = markNamedPart(makeMesh('elevation_handwheel_rim', wheelRimGeo, matBrass));
    elevWheel.position.set(0, 0.14 * S, -0.24 * S);
    turretYaw.add(elevWheel);
    wheelRimGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rWheel * 1.9, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.6);
    for (let sp = 0; sp < 2; sp++) {
        const spoke = makeMesh(`elevation_wheel_spoke_${sp + 1}`, spokeGeo, matIron);
        spoke.position.set(0, 0.14 * S, -0.24 * S);
        spoke.rotation.y = sp * Math.PI * 0.5;
        turretYaw.add(spoke);
    }
    spokeGeo.dispose();

    // Optional Armored Split-Embrasure Naval Gun Shield (Zero Barrel Clipping Across Pitch Range)
    if (hasGunShield) {
        const shieldZ = 0.24 * S;
        const glacisGeo = makeCurvedPatch(0.64 * S, 0.24 * S, 0.036 * S, 0.35, 0.06, { segX: 10, segY: 4 });
        const glacis = markNamedPart(makeMesh('gun_shield_glacis', glacisGeo, matShield));
        glacis.position.set(0, 0.13 * S, shieldZ);
        glacis.rotation.x = -0.22;
        turretYaw.add(glacis);

        const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.34 * S, 0.036 * S, 0.012 * S, 2, 2.5));
        const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
        for (const sgn of [-1, 1]) {
            const wing = makeMesh(`gun_shield_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matShield);
            wing.position.set(sgn * 0.23 * S, L.trunnionRelY + 0.03 * S, shieldZ - 0.02 * S);
            wing.rotation.set(-0.20, sgn * 0.22, 0);
            turretYaw.add(wing);

            makeStrutBetween(`shield_mount_strut_${sgn > 0 ? 'l' : 'r'}`, [sgn * L.yokeHalfW, 0.12 * S, 0.06 * S], [sgn * 0.20 * S, 0.16 * S, shieldZ - 0.02 * S], 0.022 * S, matIron, { parent: turretYaw, embed: 0.02 * S });

            for (const ry of [-0.10 * S, 0.10 * S]) {
                const rv = makeMesh(`shield_rivet_${sgn > 0 ? 'l' : 'r'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
                rv.position.set(sgn * 0.26 * S, L.trunnionRelY + 0.03 * S + ry, shieldZ + 0.002 * S);
                turretYaw.add(rv);
            }
        }
        wingGeo.dispose();
        rivetGeo.dispose();

        const shieldBrow = makeMesh('gun_shield_brow', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.055 * S, 0.055 * S, 0.014 * S, 2, 2.5)), matBrass);
        shieldBrow.position.set(0, L.trunnionRelY + 0.20 * S, shieldZ - 0.055 * S);
        shieldBrow.rotation.x = -0.22;
        turretYaw.add(shieldBrow);

        const anchorMat = makeCanvasDecal('mat_shield_anchor', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', { bgColor: pal.shield, primaryColor: pal.brass, accentColor: '#FFF6E5' });
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.35 });
        mountSurfaceDecal('gun_shield_emblem', glacis, anchorMat, [0.18 * S, 0.18 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: turretYaw
        });
    }

    // 5. Barrel Pitch Cradle & Aiming Tiller Handle
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionRelY, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 14] }
    }));

    const trunAxle = makeMesh('barrel_trunnion_axle', makeLatheProfile([[0, -L.yokeHalfW - 0.02 * S], [0.044 * S, -L.yokeHalfW - 0.02 * S], [0.044 * S, L.yokeHalfW + 0.02 * S], [0, L.yokeHalfW + 0.02 * S]], 12), matIron);
    trunAxle.rotation.z = Math.PI * 0.5;
    barrelPitch.add(trunAxle);

    const cradleCollar = markNamedPart(makeMesh('barrel_cradle_collar', makeRoundedBox(0.24 * S, 0.16 * S, 0.22 * S, 0.032 * S, 2, 2.4), matIron));
    cradleCollar.position.set(0, -0.02 * S, 0);
    barrelPitch.add(cradleCollar);

    // Classic Swivel-Gun Rear Aiming Tiller Handle (Oak & Brass)
    makeStrutBetween('tiller_neck_bar', [0, -0.01 * S, -0.10 * S], [0, 0.02 * S, -0.44 * S], 0.026 * S, matIron, { parent: barrelPitch, embed: 0.025 * S });
    const tillerGripGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.038 * S, 0.06 * S], [0.036 * S, 0.18 * S],
        [0.026 * S, 0.24 * S], [0, 0.24 * S]
    ], 12);
    tillerGripGeo.rotateX(-Math.PI * 0.5);
    const tillerGrip = markNamedPart(makeMesh('tiller_wood_grip', tillerGripGeo, matDeck));
    tillerGrip.position.set(0, 0.02 * S, -0.43 * S);
    barrelPitch.add(tillerGrip);

    const tillerPommel = makeMesh('tiller_brass_pommel', new THREE.SphereGeometry(0.034 * S, 10, 8), matBrass);
    tillerPommel.position.set(0, 0.02 * S, -0.67 * S);
    barrelPitch.add(tillerPommel);

    // 6. Prismatic Recoil Barrel Assembly (recoil_pivot slides along -Z)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const rB = L.rBarrelBreech;
    const rM = L.rBarrelMuzzle;
    const z0 = L.breechBackZ;
    const z1 = L.muzzleZ;
    const zMid = z0 + (z1 - z0) * 0.36;
    const barrelGeo = makeLatheProfile([
        [0, z0 - 0.08 * S],
        [0.036 * S, z0 - 0.075 * S],
        [0.044 * S, z0 - 0.04 * S],
        [0.028 * S, z0 - 0.01 * S],
        [rB * 1.06, z0],
        [rB * 1.12, z0 + 0.03 * S],
        [rB, z0 + 0.06 * S],
        [rB * 0.94, zMid],
        [rM * 0.96, z1 - 0.12 * S],
        [rM * 1.24, z1 - 0.045 * S],
        [rM * 1.18, z1],
        [rM * 0.62, z1],
        [rM * 0.58, z1 - 0.09 * S],
        [0, z1 - 0.09 * S]
    ], 18);
    barrelGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(markNamedPart(makeMesh('cannon_barrel_main', barrelGeo, matBarrel)));

    // Raised Brass Reinforce Bands
    for (const [bi, bz, br] of [
        [1, z0 + 0.08 * S, rB * 1.05],
        [2, zMid, rB * 0.98],
        [3, z1 - 0.13 * S, rM * 1.02]
    ]) {
        const bandGeo = new THREE.TorusGeometry(br, 0.015 * S, 8, 16);
        const band = makeMesh(`barrel_brass_band_${bi}`, bandGeo, matBrass);
        band.position.set(0, 0, bz);
        recoilPivot.add(band);
        bandGeo.dispose();
    }

    // Iron & Brass Sights + Touch-Hole Flash Pan with Slow-Match Ember
    const rearSight = makeMesh('barrel_rear_sight', makeRoundedBox(0.054 * S, 0.042 * S, 0.024 * S, 0.006 * S, 1, 2.6), matBrass);
    rearSight.position.set(0, rB + 0.018 * S, z0 + 0.08 * S);
    const frontSight = makeMesh('barrel_front_sight', makeRoundedBox(0.018 * S, 0.048 * S, 0.038 * S, 0.005 * S, 1, 2.6), matBrass);
    frontSight.position.set(0, rM * 1.18 + 0.016 * S, z1 - 0.045 * S);
    const flashPan = makeMesh('barrel_flash_pan', makeRoundedBox(0.048 * S, 0.032 * S, 0.068 * S, 0.008 * S, 1, 2.5), matBrass);
    flashPan.position.set(-rB * 0.85, rB * 0.55, z0 + 0.12 * S);
    const matchEmber = makeMesh('barrel_match_ember', new THREE.SphereGeometry(0.016 * S, 8, 6), matGlow, false);
    matchEmber.position.set(-rB * 0.92, rB * 0.72, z0 + 0.12 * S);
    recoilPivot.add(rearSight, frontSight, flashPan, matchEmber);

    // 7. Standard Sockets & Analytical Colliders
    addSocket('turret_muzzle', recoilPivot, [0, 0, z1 + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('optic_rail', barrelPitch, [0, rB + 0.05 * S, 0.04 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([plinthBase, pedCol, slewRing], { name: 'col_deck_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_swivel_gun_head', type: 'box', parentNode: turretYaw, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
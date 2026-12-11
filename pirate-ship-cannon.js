// Asset: pirate_ship_cannon | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Naval broadside cannon on a stepped oak truck carriage with rotary yaw, trunnion pitch, and prismatic recoil.

export const meta = {
    id: 'pirate_ship_cannon',
    name: 'Pirate Ship Cannon',
    pack: 'pirate_cove',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_turret', 'barrel_elevation', 'recoil_slide', 'night_lantern'],
    sceneTags: ['cannon', 'pirate', 'ship', 'naval', 'turret', 'artillery', 'maritime', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'blackbeard_iron', options: ['blackbeard_iron', 'royal_brass', 'cursed_barnacle'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.65, min: 1.35, max: 2.05, step: 0.1 },
        elevationDeg: { type: 'number', group: 'state', default: 8, min: -8, max: 28, step: 4 },
        hasDeckGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Blackbeard Broadside',
            values: { colorway: 'blackbeard_iron', accentColor: '', barrelLength: 1.65, elevationDeg: 8, hasDeckGear: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Deck Swivel Carronade',
            values: { colorway: 'blackbeard_iron', accentColor: '', barrelLength: 1.35, elevationDeg: 4, hasDeckGear: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Flagship Long Nine',
            values: { colorway: 'royal_brass', accentColor: '', barrelLength: 2.05, elevationDeg: 16, hasDeckGear: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Cursed Ghost Broadside',
            values: { colorway: 'cursed_barnacle', accentColor: '#00E5FF', barrelLength: 1.75, elevationDeg: 12, hasDeckGear: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Siege Mortar Elevation',
            values: { colorway: 'royal_brass', accentColor: '#FF9E2C', barrelLength: 1.85, elevationDeg: 24, hasDeckGear: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['pirate_powder_keg', 'pirate_treasure_chest', 'pirate_harbor_lantern', 'pirate_wooden_pier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        inferWorldTerrainRoleProfile, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['blackbeard_iron', 'royal_brass', 'cursed_barnacle'], 'blackbeard_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 1.35, 2.05, 1.65);
    const elevationDeg = clamp(options.elevationDeg, -8, 28, 8);
    const hasDeckGear = options.hasDeckGear !== undefined ? Boolean(options.hasDeckGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, elevationDeg, hasDeckGear, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        blackbeard_iron: {
            wood: '#865732', darkWood: '#5A381E', barrel: '#3A414A', brass: '#D4A24C',
            rope: '#C9AE7E', glow: '#FF9E2C', crestBg: '#3A2314'
        },
        royal_brass: {
            wood: '#9A6336', darkWood: '#6B3F20', barrel: '#9E7438', brass: '#E2B857',
            rope: '#D4BE92', glow: '#FFAE38', crestBg: '#1F3B5C'
        },
        cursed_barnacle: {
            wood: '#5A554E', darkWood: '#3C3A36', barrel: '#33494B', brass: '#8FA58A',
            rope: '#8D8E7A', glow: '#00E5FF', crestBg: '#1B2D32'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.blackbeard_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthH: 0.10 * S,
        rPlinth: 0.96 * S,
        rWheel: 0.16 * S,
        wWheel: 0.11 * S,
        carriageHalfW: 0.25 * S,
        cheekThick: 0.11 * S,
        zAxleFront: 0.36 * S,
        zAxleRear: -0.38 * S,
        trunnionY: 0.68 * S,
        trunnionZ: 0.14 * S,
        barrelLen: barrelLength * S,
        breechLen: barrelLength * 0.42 * S,
        muzzleLen: barrelLength * 0.58 * S,
        rBreech: 0.18 * S,
        rMid: 0.145 * S,
        rMuzzle: 0.125 * S,
        rMuzzleLip: 0.155 * S,
        rBore: 0.088 * S,
        rTrunnion: 0.052 * S,
        rBall: 0.072 * S,
        recoilStroke: 0.24 * S,
        smooth: roleProfile.smoothness || 2.4
    });

    const matWood = makeMat('mat_cannon_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matDarkWood = makeMat('mat_cannon_darkwood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.80, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matBarrel = makeMat('mat_cannon_barrel', 'metal_hardware', {
        color: pal.barrel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_cannon_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRope = makeMat('mat_cannon_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGlass = makeMat('mat_cannon_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42,
        depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cannon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.blackbeard_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cannon_wood) matByName.mat_cannon_wood.color.set(p.wood);
        if (matByName.mat_cannon_darkwood) matByName.mat_cannon_darkwood.color.set(p.darkWood);
        if (matByName.mat_cannon_barrel) matByName.mat_cannon_barrel.color.set(p.barrel);
        if (matByName.mat_cannon_brass) matByName.mat_cannon_brass.color.set(p.brass);
        if (matByName.mat_cannon_rope) matByName.mat_cannon_rope.color.set(p.rope);
        if (matByName.mat_cannon_glow) {
            matByName.mat_cannon_glow.color.set(g);
            setDayEmissive(matByName.mat_cannon_glow, g, 0.24);
            setNightEmissive(matByName.mat_cannon_glow, g, 1.65);
        }
    });

    // 1. Weathered Naval Deck Turntable Plinth (static base below yaw sweep)
    const plinthProfile = [
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.72],
        [L.rPlinth * 0.96, L.plinthH],
        [0, L.plinthH]
    ];
    const deckPlinth = markNamedPart(makeMesh('cannon_deck_plinth', makeLatheProfile(plinthProfile, lodSeg(24, 16)), matDarkWood));
    animGroup.add(deckPlinth);

    const railProfile = [
        [L.rPlinth * 0.84, L.plinthH - 0.008 * S],
        [L.rPlinth * 0.93, L.plinthH - 0.008 * S],
        [L.rPlinth * 0.93, L.plinthH + 0.012 * S],
        [L.rPlinth * 0.84, L.plinthH + 0.012 * S],
        [L.rPlinth * 0.84, L.plinthH - 0.008 * S]
    ];
    const traverseRail = makeMesh('deck_traverse_rail', makeLatheProfile(railProfile, lodSeg(24, 16)), matBrass);
    animGroup.add(traverseRail);

    const plankGeo = makeRoundedBox(0.18 * S, 0.016 * S, 1.48 * S, 0.006 * S, 1, 2.5);
    for (let i = -3; i <= 3; i++) {
        const px = i * 0.21 * S;
        const maxChord = Math.sqrt(Math.max(0.04, (L.rPlinth * 0.82) ** 2 - px * px)) * 1.85;
        const pMesh = makeMesh(`deck_plank_${i + 4}`, plankGeo, i % 2 === 0 ? matWood : matDarkWood);
        pMesh.position.set(px, L.plinthH + 0.004 * S, 0);
        pMesh.scale.z = Math.min(1, maxChord / (1.48 * S));
        animGroup.add(pMesh);
    }
    plankGeo.dispose();

    // 2. Rotary Yaw Pivot (Carriage + Barrel assembly)
    const turretYawPivot = mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.plinthH + 0.012 * S, 0], {
        role: 'turret_yaw',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    });

    // Carriage axles & bed
    const axleSpan = (L.carriageHalfW + L.wWheel + 0.06 * S) * 2;
    const axleGeo = bakeConvexEdgeHighlight(makeRoundedBox(axleSpan, 0.11 * S, 0.12 * S, 0.02 * S, 2, L.smooth));
    const axleFront = markNamedPart(makeMesh('carriage_axle_front', axleGeo, matDarkWood));
    axleFront.position.set(0, L.rWheel, L.zAxleFront);
    const axleRear = markNamedPart(makeMesh('carriage_axle_rear', axleGeo, matDarkWood));
    axleRear.position.set(0, L.rWheel, L.zAxleRear);
    turretYawPivot.add(axleFront, axleRear);
    axleGeo.dispose();

    const bedMesh = markNamedPart(makeMesh('carriage_bed', makeRoundedBox(L.carriageHalfW * 1.96, 0.09 * S, 1.02 * S, 0.02 * S, 2, L.smooth), matDarkWood));
    bedMesh.position.set(0, L.rWheel + 0.075 * S, -0.02 * S);
    turretYawPivot.add(bedMesh);

    const transomMesh = markNamedPart(makeMesh('carriage_front_transom', bakeConvexEdgeHighlight(makeRoundedBox(L.carriageHalfW * 1.84, 0.34 * S, 0.14 * S, 0.022 * S, 2, L.smooth)), matWood));
    transomMesh.position.set(0, L.rWheel + 0.25 * S, 0.43 * S);
    turretYawPivot.add(transomMesh);

    // 512px Maritime Compass Heraldry on Front Transom
    const crestMat = makeCanvasDecal('mat_cannon_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.crestBg, primaryColor: pal.brass, accentColor: pal.glow
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.24 });
    mountSurfaceDecal('carriage_front_crest', transomMesh, crestMat, [0.24 * S, 0.24 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: turretYawPivot
    });

    // 4 Chunky Truck Wheels (watertight lathe + iron tire + brass hub)
    const wheelProfile = [
        [0, -L.wWheel * 0.5],
        [L.rWheel * 0.92, -L.wWheel * 0.5],
        [L.rWheel, -L.wWheel * 0.36],
        [L.rWheel, L.wWheel * 0.36],
        [L.rWheel * 0.92, L.wWheel * 0.5],
        [0, L.wWheel * 0.5]
    ];
    const tireProfile = [
        [L.rWheel * 0.94, -L.wWheel * 0.44],
        [L.rWheel + 0.012 * S, -L.wWheel * 0.40],
        [L.rWheel + 0.012 * S, L.wWheel * 0.40],
        [L.rWheel * 0.94, L.wWheel * 0.44],
        [L.rWheel * 0.94, -L.wWheel * 0.44]
    ];
    const hubProfile = [
        [0, -L.wWheel * 0.68],
        [0.056 * S, -L.wWheel * 0.68],
        [0.064 * S, -L.wWheel * 0.50],
        [0.064 * S, L.wWheel * 0.50],
        [0.056 * S, L.wWheel * 0.68],
        [0, L.wWheel * 0.68]
    ];
    const wheelGeo = makeLatheProfile(wheelProfile, lodSeg(18, 12));
    const tireGeo = makeLatheProfile(tireProfile, lodSeg(18, 12));
    const hubGeo = makeLatheProfile(hubProfile, lodSeg(12, 8));
    for (const [tag, sx, sz] of [
        ['fl', 1, L.zAxleFront], ['fr', -1, L.zAxleFront],
        ['rl', 1, L.zAxleRear], ['rr', -1, L.zAxleRear]
    ]) {
        const wx = sx * (L.carriageHalfW + L.wWheel * 0.52);
        const wMesh = markNamedPart(makeMesh(`truck_wheel_${tag}`, wheelGeo, matWood));
        wMesh.position.set(wx, L.rWheel, sz);
        wMesh.rotation.z = Math.PI * 0.5;
        const tMesh = makeMesh(`truck_tire_${tag}`, tireGeo, matBarrel);
        tMesh.position.set(wx, L.rWheel, sz);
        tMesh.rotation.z = Math.PI * 0.5;
        const hMesh = makeMesh(`truck_hub_${tag}`, hubGeo, matBrass);
        hMesh.position.set(wx, L.rWheel, sz);
        hMesh.rotation.z = Math.PI * 0.5;
        turretYawPivot.add(wMesh, tMesh, hMesh);
    }
    wheelGeo.dispose(); tireGeo.dispose(); hubGeo.dispose();

    // Twin Stepped Naval Carriage Cheeks (2D u -> +Z, v -> +Y with axis: 'x')
    const cheekBotY = L.rWheel + 0.04 * S;
    const cheekPts = [
        [-0.56 * S, cheekBotY],
        [0.50 * S, cheekBotY],
        [0.52 * S, L.trunnionY - 0.04 * S],
        [0.24 * S, L.trunnionY - 0.02 * S],
        [0.20 * S, L.trunnionY - 0.065 * S],
        [0.08 * S, L.trunnionY - 0.065 * S],
        [0.04 * S, L.trunnionY - 0.02 * S],
        [-0.12 * S, L.trunnionY - 0.04 * S],
        [-0.14 * S, L.trunnionY - 0.14 * S],
        [-0.30 * S, L.trunnionY - 0.14 * S],
        [-0.32 * S, L.trunnionY - 0.25 * S],
        [-0.46 * S, L.trunnionY - 0.25 * S],
        [-0.48 * S, L.trunnionY - 0.35 * S],
        [-0.58 * S, L.trunnionY - 0.35 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.016 * S, { axis: 'x', cornerRadius: 0.014 * S }));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThick + 0.024 * S, 0.055 * S, 0.24 * S, 0.016 * S, 2, 2.5));
    const boltGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.65, scaleY: 1, scaleZ: 1 });
    const eyeRingGeo = makeTaperedTube([
        [0, 0, -0.045 * S], [0, 0.045 * S, 0], [0, 0, 0.045 * S], [0, -0.045 * S, 0]
    ], 0.014 * S, 14, 8, { closed: true });

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const cx = sx * L.carriageHalfW;
        const cheek = markNamedPart(makeMesh(`carriage_cheek_${side}`, cheekGeo, matWood));
        cheek.position.set(cx, 0, 0);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`trunnion_cap_${side}`, capGeo, matBrass);
        cap.position.set(cx, L.trunnionY + 0.032 * S, L.trunnionZ);
        turretYawPivot.add(cap);

        for (const [bi, bz, by] of [
            [1, 0.36 * S, L.trunnionY - 0.14 * S],
            [2, 0.02 * S, L.trunnionY - 0.14 * S],
            [3, -0.22 * S, L.trunnionY - 0.24 * S],
            [4, -0.44 * S, L.trunnionY - 0.36 * S]
        ]) {
            const bolt = makeMesh(`cheek_bolt_${side}_${bi}`, boltGeo, matBrass);
            bolt.position.set(cx + sx * (L.cheekThick * 0.5 + 0.008 * S), by, bz);
            turretYawPivot.add(bolt);
        }

        const eyeRing = makeMesh(`breeching_ring_${side}`, eyeRingGeo, matBrass);
        eyeRing.position.set(cx + sx * (L.cheekThick * 0.5 + 0.028 * S), L.rWheel + 0.22 * S, -0.18 * S);
        eyeRing.rotation.z = sx * 0.35;
        turretYawPivot.add(eyeRing);
    }
    cheekGeo.dispose(); capGeo.dispose(); boltGeo.dispose(); eyeRingGeo.dispose();

    // Wooden Elevation Quoin Wedge (back_34 detail)
    const quoinPts = [
        [-0.22 * S, 0],
        [0.14 * S, 0],
        [-0.22 * S, 0.13 * S]
    ];
    const quoinMesh = markNamedPart(makeMesh('elevation_quoin', makeBeveledExtrude(quoinPts, 0.24 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.01 * S }), matWood));
    quoinMesh.position.set(0, L.rWheel + 0.12 * S, -0.18 * S);
    const quoinKnob = makeMesh('quoin_handle', makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.03 }), matBrass);
    quoinKnob.position.set(0, L.rWheel + 0.18 * S, -0.42 * S);
    turretYawPivot.add(quoinMesh, quoinKnob);

    // 3. Barrel Pitch Pivot -> Offset -> Recoil Prismatic Slide Pivot
    const barrelPitchPivot = mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionY, L.trunnionZ], {
        role: 'barrel_pitch',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-28, 12] }
    });
    const barrelOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_offset', [-THREE.MathUtils.degToRad(elevationDeg), 0, 0], [0, 0, 0]);
    const recoilPivot = mountPivotAtLocal('recoil_pivot', barrelOffset, [0, 0, 0], {
        role: 'barrel_recoil',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    });

    // Watertight Sculpted Cannon Barrel with Hollow Recessed Bore (rotation.x = +PI/2 maps +Y -> +Z)
    const bLen = L.breechLen;
    const mLen = L.muzzleLen;
    const barrelProfile = [
        [0, -bLen - 0.14 * S],
        [0.052 * S, -bLen - 0.13 * S],
        [0.068 * S, -bLen - 0.09 * S],
        [0.044 * S, -bLen - 0.04 * S],
        [0.095 * S, -bLen - 0.015 * S],
        [L.rBreech * 0.88, -bLen + 0.03 * S],
        [L.rBreech, -bLen + 0.10 * S],
        [L.rBreech * 0.96, -bLen * 0.25],
        [L.rMid * 1.06, -bLen * 0.20],
        [L.rMid, mLen * 0.35],
        [L.rMuzzle * 1.04, mLen * 0.78],
        [L.rMuzzle * 0.96, mLen * 0.84],
        [L.rMuzzleLip, mLen * 0.93],
        [L.rMuzzleLip * 0.95, mLen],
        [L.rBore, mLen],
        [L.rBore, mLen - 0.32 * S],
        [0, mLen - 0.32 * S]
    ];
    const barrelMesh = markNamedPart(makeMesh('cannon_barrel', makeLatheProfile(barrelProfile, lodSeg(26, 18)), matBarrel));
    barrelMesh.rotation.x = Math.PI * 0.5;
    recoilPivot.add(barrelMesh);

    // 3 Chunky Brass Reinforce Hoops
    for (const [hi, hz, hr] of [
        [1, -bLen + 0.11 * S, L.rBreech + 0.012 * S],
        [2, -bLen * 0.22, L.rMid * 1.06 + 0.012 * S],
        [3, mLen * 0.80, L.rMuzzle * 1.04 + 0.012 * S]
    ]) {
        const hoopPts = [
            [hr - 0.018 * S, -0.024 * S],
            [hr, -0.020 * S],
            [hr + 0.006 * S, 0],
            [hr, 0.020 * S],
            [hr - 0.018 * S, 0.024 * S],
            [hr - 0.018 * S, -0.024 * S]
        ];
        const hoop = makeMesh(`barrel_brass_hoop_${hi}`, makeLatheProfile(hoopPts, lodSeg(24, 14)), matBrass);
        hoop.rotation.x = Math.PI * 0.5;
        hoop.position.z = hz;
        recoilPivot.add(hoop);
    }

    // Twin Trunnions bridging barrel to carriage cheeks
    const trunnionSpan = L.carriageHalfW * 2 + L.cheekThick * 0.65;
    const trunnionProfile = [
        [0, -trunnionSpan * 0.5],
        [L.rTrunnion, -trunnionSpan * 0.5],
        [L.rTrunnion, trunnionSpan * 0.5],
        [0, trunnionSpan * 0.5]
    ];
    const trunnionMesh = markNamedPart(makeMesh('barrel_trunnions', makeLatheProfile(trunnionProfile, lodSeg(14, 10)), matBarrel));
    trunnionMesh.rotation.z = Math.PI * 0.5;
    recoilPivot.add(trunnionMesh);

    // Touchhole Vent Pan, Burning Slow-Match Fuse & Localized Bore Glow
    const ventPan = makeMesh('breech_vent_pan', makeRoundedBox(0.08 * S, 0.032 * S, 0.09 * S, 0.01 * S, 1, 2.5), matBrass);
    ventPan.position.set(0, L.rBreech - 0.005 * S, -bLen * 0.68);
    recoilPivot.add(ventPan);

    const fusePts = [
        [0, L.rBreech + 0.005 * S, -bLen * 0.68],
        [0.03 * S, L.rBreech + 0.075 * S, -bLen * 0.72],
        [-0.02 * S, L.rBreech + 0.13 * S, -bLen * 0.80],
        [0.02 * S, L.rBreech + 0.17 * S, -bLen * 0.84]
    ];
    const fuseMesh = makeMesh('breech_slow_match', makeTaperedTube(fusePts, [0.012 * S, 0.011 * S, 0.010 * S, 0.008 * S], 12, 8), matRope);
    const emberMesh = markNamedPart(makeMesh('fuse_ember_glow', makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.12 }), matGlow, false));
    emberMesh.position.set(0.02 * S, L.rBreech + 0.175 * S, -bLen * 0.845);
    recoilPivot.add(fuseMesh, emberMesh);

    const boreGlowGeo = makeLatheProfile([[0, 0], [L.rBore * 0.86, 0], [L.rBore * 0.86, 0.02 * S], [0, 0.02 * S]], lodSeg(16, 10));
    const boreGlow = makeMesh('muzzle_bore_glow', boreGlowGeo, matGlow, false);
    boreGlow.rotation.x = Math.PI * 0.5;
    boreGlow.position.z = mLen - 0.31 * S;
    recoilPivot.add(boreGlow);

    // 4. Asymmetric Naval Deck Gear (Structure Knob — parented to turretYawPivot for 360-deg sweep safety)
    if (hasDeckGear) {
        // Left Side (+X): Rammer & Sponge Stave on Twin Brackets
        const staveX = L.carriageHalfW + L.cheekThick * 0.5 + 0.055 * S;
        const staveY = L.rWheel + 0.34 * S;
        const staveMesh = markNamedPart(makeMesh('rammer_stave', makeTaperedTube([[staveX, staveY, -0.58 * S], [staveX, staveY, 0.62 * S]], 0.022 * S, 10, 8), matWood));
        const spongeMesh = makeMesh('rammer_sponge_head', makeSmoothBlob(0.068 * S, { wSeg: 12, hSeg: 10, amp: 0.06, scaleX: 0.9, scaleY: 0.9, scaleZ: 1.55 }), matRope);
        spongeMesh.position.set(staveX, staveY, 0.62 * S);
        const rammerCap = makeMesh('rammer_brass_cap', makeLatheProfile([[0, -0.05 * S], [0.056 * S, -0.05 * S], [0.056 * S, 0.05 * S], [0, 0.05 * S]], 12), matBrass);
        rammerCap.rotation.x = Math.PI * 0.5;
        rammerCap.position.set(staveX, staveY, -0.56 * S);
        turretYawPivot.add(staveMesh, spongeMesh, rammerCap);

        for (const [bi, bz] of [[1, 0.24 * S], [2, -0.26 * S]]) {
            makeStrutBetween(`rammer_bracket_${bi}`, [L.carriageHalfW + L.cheekThick * 0.4, staveY - 0.03 * S, bz], [staveX + 0.015 * S, staveY, bz], 0.014 * S, matBrass, { parent: turretYawPivot, embed: 0.02 * S });
        }

        // Right Side (-X): Coiled Breeching Rope & Hanging Brass Harbor Lantern
        const ropeX = -(L.carriageHalfW + L.cheekThick * 0.5 + 0.045 * S);
        const ropePts = [
            [ropeX, L.rWheel + 0.22 * S, -0.18 * S],
            [ropeX - 0.05 * S, L.rWheel + 0.08 * S, -0.04 * S],
            [ropeX - 0.04 * S, L.rWheel + 0.05 * S, 0.16 * S],
            [ropeX - 0.01 * S, L.rWheel + 0.18 * S, 0.26 * S],
            [ropeX - 0.04 * S, L.rWheel + 0.28 * S, 0.06 * S]
        ];
        const ropeCoil = markNamedPart(makeMesh('breeching_rope_coil', makeTaperedTube(ropePts, 0.026 * S, 24, 10, { closed: true }), matRope));
        turretYawPivot.add(ropeCoil);

        const postBaseX = -(L.carriageHalfW + 0.02 * S);
        const postBaseZ = -0.44 * S;
        const crookPts = [
            [postBaseX, L.trunnionY - 0.32 * S, postBaseZ],
            [postBaseX - 0.06 * S, L.trunnionY + 0.06 * S, postBaseZ - 0.06 * S],
            [postBaseX - 0.16 * S, L.trunnionY + 0.16 * S, postBaseZ - 0.08 * S],
            [postBaseX - 0.22 * S, L.trunnionY + 0.10 * S, postBaseZ - 0.08 * S]
        ];
        const lanternCrook = makeMesh('lantern_iron_crook', makeTaperedTube(crookPts, 0.016 * S, 16, 8), matBarrel);
        turretYawPivot.add(lanternCrook);

        const lx = postBaseX - 0.22 * S;
        const ly = L.trunnionY - 0.06 * S;
        const lz = postBaseZ - 0.08 * S;
        makeStrutBetween('lantern_hang_link', [lx, L.trunnionY + 0.11 * S, lz], [lx, ly + 0.11 * S, lz], 0.009 * S, matBrass, { parent: turretYawPivot, embed: 0.015 * S });

        const capPts = [[0, 0], [0.088 * S, 0], [0.068 * S, 0.045 * S], [0.026 * S, 0.085 * S], [0, 0.095 * S]];
        const lanternCap = markNamedPart(makeMesh('harbor_lantern_cap', makeLatheProfile(capPts, 8), matBrass));
        lanternCap.position.set(lx, ly + 0.055 * S, lz);
        const lanternBase = makeMesh('harbor_lantern_base', makeLatheProfile([[0, -0.04 * S], [0.065 * S, -0.04 * S], [0.082 * S, 0], [0, 0]], 8), matBrass);
        lanternBase.position.set(lx, ly - 0.055 * S, lz);
        const lanternGlass = makeMesh('harbor_lantern_glass', makeLatheProfile([[0, -0.055 * S], [0.064 * S, -0.055 * S], [0.074 * S, 0.055 * S], [0, 0.055 * S]], 8), matGlass, false);
        lanternGlass.position.set(lx, ly, lz);
        const lanternFlame = makeMesh('harbor_lantern_flame', makeSmoothBlob(0.030 * S, { wSeg: 8, hSeg: 8, amp: 0.08, scaleX: 0.78, scaleY: 1.45, scaleZ: 0.78 }), matGlow, false);
        lanternFlame.position.set(lx, ly - 0.005 * S, lz);
        turretYawPivot.add(lanternCap, lanternBase, lanternGlass, lanternFlame);

        // Rear Shot Garland & Analytical 4-Ball Cannonball Pyramid
        const rackZ = -0.60 * S;
        const rackY = L.rWheel + 0.04 * S;
        const shotTray = markNamedPart(makeMesh('rear_shot_garland', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.065 * S, 0.28 * S, 0.015 * S, 2, 2.5)), matDarkWood));
        shotTray.position.set(0, rackY, rackZ);
        turretYawPivot.add(shotTray);

        const ballGeo = makeSmoothBlob(L.rBall, { wSeg: 12, hSeg: 10, amp: 0.015 });
        const dBall = L.rBall * 2.04;
        const baseY = rackY + 0.03 * S + L.rBall * 0.88;
        const triH = dBall * Math.sqrt(3) * 0.5;
        const ballCoords = [
            [-dBall * 0.5, baseY, rackZ - triH * 0.33],
            [dBall * 0.5, baseY, rackZ - triH * 0.33],
            [0, baseY, rackZ + triH * 0.67],
            [0, baseY + dBall * Math.sqrt(2 / 3), rackZ]
        ];
        ballCoords.forEach(([bx, by, bz], idx) => {
            const bMesh = makeMesh(`cannonball_${idx + 1}`, ballGeo, matBarrel);
            bMesh.position.set(bx, by, bz);
            bMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
            turretYawPivot.add(bMesh);
        });
        ballGeo.dispose();
    }

    // 5. Sockets & Analytical Colliders
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleLen + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('ammo_slot', turretYawPivot, [0, L.rWheel + 0.14 * S, -0.60 * S], [0, Math.PI, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(deckPlinth, { name: 'col_cannon_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([axleFront, axleRear, transomMesh, bedMesh], { name: 'col_cannon_carriage', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(barrelMesh, { name: 'col_cannon_barrel', type: 'capsule', parentNode: recoilPivot, axis: 'z', layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}
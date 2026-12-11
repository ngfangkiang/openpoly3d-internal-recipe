// Asset: yellow_bath_duck | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Iconic vinyl_chibi yellow rubber bath duck on a recessed water-ripple tray with articulated head/wings,
// optional golden bath crown, inflatable swim ring, orbiting soap bubbles, and waterproof night LED core.

export const meta = {
    id: 'yellow_bath_duck',
    name: 'Yellow Bath Duck',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'bath_toy', 'squeaker_collectible'],
    sceneTags: ['bath', 'duck', 'toy', 'vinyl', 'collectible', 'product', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_yellow', options: ['classic_yellow', 'bubblegum_pink', 'mint_spa'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.18, step: 0.04 },
        bathAccessory: { type: 'select', group: 'structure', default: 'gold_crown', options: ['classic_clean', 'gold_crown', 'swim_ring', 'royal_float'] },
        hasBubbleOrbit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Yellow Crown Duck',
            values: { colorway: 'classic_yellow', accentColor: '', plumpness: 1.0, bathAccessory: 'gold_crown', hasBubbleOrbit: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pure Classic Bath Duck',
            values: { colorway: 'classic_yellow', accentColor: '', plumpness: 0.9, bathAccessory: 'classic_clean', hasBubbleOrbit: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Royal Float Duck',
            values: { colorway: 'bubblegum_pink', accentColor: '', plumpness: 1.14, bathAccessory: 'royal_float', hasBubbleOrbit: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Glow Bath Lamp Duck',
            values: { colorway: 'classic_yellow', accentColor: '#00E5FF', plumpness: 1.04, bathAccessory: 'gold_crown', hasBubbleOrbit: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Mint Spa Swim Ring Duck',
            values: { colorway: 'mint_spa', accentColor: '#FF9E2C', plumpness: 1.08, bathAccessory: 'swim_ring', hasBubbleOrbit: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['soap_dispenser_bottle', 'ceramic_bath_tub_diorama', 'rubber_whale_bath_toy', 'vinyl_froggy_sponge_holder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeVinylHead, evalVinylHeadPoint, buildStylizedEye, createCreatureTorsoSpec,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_yellow', 'bubblegum_pink', 'mint_spa'], 'classic_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumpness = clamp(options.plumpness, 0.9, 1.18, 1.0);
    const bathAccessory = pick(options.bathAccessory, ['classic_clean', 'gold_crown', 'swim_ring', 'royal_float'], 'gold_crown');
    const hasBubbleOrbit = options.hasBubbleOrbit !== undefined ? Boolean(options.hasBubbleOrbit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, plumpness, bathAccessory, hasBubbleOrbit, nightMode, scale: S });

    const PALETTES = {
        classic_yellow: {
            vinyl: '#FFD629',
            bill: '#FF7A1A',
            blush: '#FF8A80',
            plinth: '#EAEFF5',
            water: '#6BD8F5',
            ringBase: '#FF5E7E',
            ringStripe: '#FFF6E5',
            brass: '#D4A24C',
            glow: '#00E5FF'
        },
        bubblegum_pink: {
            vinyl: '#FF94B8',
            bill: '#FF9E2C',
            blush: '#FF5A7A',
            plinth: '#F2E9F0',
            water: '#8FD3F4',
            ringBase: '#2F6FD6',
            ringStripe: '#FFF6E5',
            brass: '#E2B45A',
            glow: '#FF3B6B'
        },
        mint_spa: {
            vinyl: '#7AD9B8',
            bill: '#FF8833',
            blush: '#FF9E8A',
            plinth: '#E5EFEA',
            water: '#7CE3EC',
            ringBase: '#FF9E2C',
            ringStripe: '#FFF8EC',
            brass: '#D4A24C',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const hasCrown = bathAccessory === 'gold_crown' || bathAccessory === 'royal_float';
    const hasSwimRing = bathAccessory === 'swim_ring' || bathAccessory === 'royal_float';

    const L = strictLayout({
        S,
        plumpness,
        plinthW: 0.84 * S,
        plinthH: 0.11 * S,
        plinthD: 0.90 * S,
        footH: 0.022 * S,
        bodyLen: 0.64 * S * plumpness,
        bodyHalfL: 0.32 * S * plumpness,
        bodyRx: 0.24 * S * plumpness,
        bodyRy: 0.205 * S,
        headH: 0.35 * S * (0.94 + 0.06 * plumpness),
        neckH: 0.105 * S,
        rEye: 0.036 * S,
        rSqueaker: 0.052 * S,
        rSwimTube: 0.072 * S
    });

    const matVinyl = makeMat('mat_duck_vinyl', 'primary_surface', {
        color: pal.vinyl, roughness: 0.42, metalness: 0.04,
        hdrClearcoat: 0.48, hdrClearcoatRoughness: 0.26
    });
    const matBill = makeMat('mat_duck_bill', 'organic_skin', {
        color: pal.bill, roughness: 0.34, metalness: 0.04,
        hdrClearcoat: 0.56, hdrClearcoatRoughness: 0.22
    });
    const matBlush = makeMat('mat_duck_blush', 'cloth_accent', {
        color: pal.blush, roughness: 0.46, metalness: 0.02
    });
    const matPlinth = makeMat('mat_bath_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matPlinthTrim = makeMat('mat_bath_plinth_trim', 'stone_mineral', {
        color: '#C7D3DF', roughness: 0.72, metalness: 0.04
    });
    const matBrass = makeMat('mat_bath_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRingBase = makeMat('mat_swim_ring_base', 'cloth_accent', {
        color: pal.ringBase, roughness: 0.32, metalness: 0.05,
        hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.18
    });
    const matRingStripe = makeMat('mat_swim_ring_stripe', 'secondary_trim', {
        color: pal.ringStripe, roughness: 0.36, metalness: 0.04,
        hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.22
    });
    const matWater = makeMat('mat_bath_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide,
        transparentLayer: 'outer', renderOrder: 6
    });
    const matBubble = makeMat('mat_soap_bubble', 'glass_clear', {
        color: '#E6F9FF', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide,
        transparentLayer: 'outer', renderOrder: 8
    });
    const matLedGlow = makeMat('mat_duck_led_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_duck_vinyl) matByName.mat_duck_vinyl.color.set(p.vinyl);
        if (matByName.mat_duck_bill) matByName.mat_duck_bill.color.set(p.bill);
        if (matByName.mat_duck_blush) matByName.mat_duck_blush.color.set(p.blush);
        if (matByName.mat_bath_plinth) matByName.mat_bath_plinth.color.set(p.plinth);
        if (matByName.mat_bath_brass) matByName.mat_bath_brass.color.set(p.brass);
        if (matByName.mat_swim_ring_base) matByName.mat_swim_ring_base.color.set(p.ringBase);
        if (matByName.mat_swim_ring_stripe) matByName.mat_swim_ring_stripe.color.set(p.ringStripe);
        if (matByName.mat_bath_water) matByName.mat_bath_water.color.set(p.water);
        if (matByName.mat_duck_led_glow) {
            matByName.mat_duck_led_glow.color.set(g);
            setDayEmissive(matByName.mat_duck_led_glow, g, 0.24);
            setNightEmissive(matByName.mat_duck_led_glow, g, 1.48);
        }
        if (matByName.mat_duck_plaque_decal) {
            setDayEmissive(matByName.mat_duck_plaque_decal, g, 0.22);
            setNightEmissive(matByName.mat_duck_plaque_decal, g, 1.25);
        }
    });

    // 1. Bath Tray Plinth, Recessed Water Basin & Spec Plaque
    const plinthBaseY = L.footH * 0.80;
    const plinthMesh = markNamedPart(makeMesh(
        'bath_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.042 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinthMesh.position.set(0, plinthBaseY + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const plinthTopY = plinthBaseY + L.plinthH;
    const footGeo = makeRoundedBox(0.115 * S, L.footH, 0.115 * S, 0.009 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`bath_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matPlinthTrim);
            foot.position.set(sx * L.plinthW * 0.37, L.footH * 0.5, sz * L.plinthD * 0.37);
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const basinRimH = 0.036 * S;
    const basinMesh = markNamedPart(makeMesh(
        'bath_plinth_basin',
        makeRecessedPanel(L.plinthW * 0.86, basinRimH, L.plinthD * 0.86, 0.044 * S, 0.024 * S, 0.009 * S, { upAxis: '+y' }),
        matPlinthTrim
    ));
    basinMesh.position.set(0, plinthTopY + basinRimH * 0.5 - 0.006 * S, 0);
    animGroup.add(basinMesh);

    const waterY = plinthTopY + 0.014 * S;
    const rWater = Math.min(L.plinthW, L.plinthD) * 0.365;
    const waterGeo = makeLatheProfile([
        [0, 0],
        [rWater * 0.25, 0.005 * S],
        [rWater * 0.45, 0.001 * S],
        [rWater * 0.68, 0.006 * S],
        [rWater * 0.86, 0.002 * S],
        [rWater, 0.004 * S],
        [rWater, -0.008 * S],
        [0, -0.008 * S]
    ], lodSeg(28, 18));
    const waterMesh = markNamedPart(makeMesh('bath_plinth_water', waterGeo, matWater, false));
    waterMesh.position.set(0, waterY, 0);
    animGroup.add(waterMesh);

    const rearDrainRib = makeMesh(
        'bath_plinth_rear_vent',
        makeRecessedPanel(L.plinthW * 0.44, L.plinthH * 0.46, 0.032 * S, 0.018 * S, 0.016 * S, 0.006 * S),
        matPlinthTrim
    );
    rearDrainRib.rotation.y = Math.PI;
    rearDrainRib.position.set(0, plinthBaseY + L.plinthH * 0.5, -L.plinthD * 0.5 + 0.010 * S);
    animGroup.add(rearDrainRib);

    const plaqueBezel = markNamedPart(makeMesh(
        'bath_plaque_bezel',
        makeRoundedBox(0.34 * S, 0.088 * S, 0.040 * S, 0.012 * S, 2, 2.5),
        matBrass
    ));
    mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_duck_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFD629';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('QUACK NO. 01', w * 0.5, h * 0.38, w - 64);
        ctx2d.fillStyle = '#E8F6FF';
        ctx2d.font = '600 24px sans-serif';
        ctx2d.fillText('VINYL BATH EDITION', w * 0.5, h * 0.72, w - 72);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('bath_plaque_face', plaqueBezel, matPlaque, [0.285 * S, 0.064 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 2. Sculpted Vinyl Duck Body & Articulated Root Pivot
    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.bodyRx, L.bodyRy, 1.04, 0.88, 0.024 * S, {
        proportionMode: 'chibi_steed',
        dorsalRidge: 0.0,
        sternalKeel: 0.06,
        bellyFlat: 0.28
    });
    const midSlice = torsoSpec.evalAtZ(0);
    const bodyPivotY = waterY + 0.002 * S - midSlice.botY;

    const duckBodyPivot = markNamedPart(mountPivotAtLocal('duck_body_pivot', animGroup, [0, bodyPivotY, 0], {
        role: 'showcase_body',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-25, 25], z: [-10, 10] },
        idleMotion: { bobAmpMeters: 0.012 * S, bobHz: 0.85, swayAmpDeg: 3.0, swayHz: 0.55 }
    }));

    const bodyGeo = torsoSpec.makeTorsoGeo({ tubularSeg: lodSeg(22, 14), radialSeg: lodSeg(22, 14), smoothCapNormals: true });
    const bodyMesh = markNamedPart(makeMesh('duck_body_hull', bodyGeo, matVinyl));
    duckBodyPivot.add(bodyMesh);

    // Sculpted Upturned Duck Tail Flick (Lofted seamlessly from rear croup)
    const rearSlice = torsoSpec.evalAtZ(-L.bodyHalfL * 0.62);
    const tailPath = [
        [0, rearSlice.cy - 0.015 * S, -L.bodyHalfL * 0.56],
        [0, rearSlice.cy + 0.025 * S, -L.bodyHalfL * 0.84],
        [0, rearSlice.topY + 0.055 * S, -L.bodyHalfL * 1.08],
        [0, rearSlice.topY + 0.130 * S, -L.bodyHalfL * 1.24]
    ];
    const tailStations = [
        { t: 0.0, profile: 'circle', scaleX: rearSlice.rx * 0.72, scaleY: rearSlice.ry * 0.64 },
        { t: 0.38, profile: 'circle', scaleX: rearSlice.rx * 0.52, scaleY: rearSlice.ry * 0.44 },
        { t: 0.74, profile: 'circle', scaleX: rearSlice.rx * 0.28, scaleY: rearSlice.ry * 0.22 },
        { t: 1.0, profile: 'circle', scaleX: 0.016 * S, scaleY: 0.012 * S }
    ];
    const tailGeo = makeLoftSurface(tailPath, tailStations, {
        tubularSeg: lodSeg(14, 8), radialSeg: lodSeg(16, 10),
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const tailMesh = markNamedPart(makeMesh('duck_tail_flick', tailGeo, matVinyl));
    duckBodyPivot.add(tailMesh);

    // Underside Molded Brass Squeaker Valve
    const squeakerGeo = makeLatheProfile([
        [0, -0.008 * S],
        [L.rSqueaker * 0.55, -0.008 * S],
        [L.rSqueaker * 0.62, -0.002 * S],
        [L.rSqueaker, -0.002 * S],
        [L.rSqueaker, 0.012 * S],
        [0, 0.012 * S]
    ], lodSeg(16, 10));
    const squeakerMesh = makeMesh('duck_belly_squeaker', squeakerGeo, matBrass);
    squeakerMesh.position.set(0, midSlice.botY + 0.004 * S, -0.02 * S);
    duckBodyPivot.add(squeakerMesh);

    // Waterproof Night-Glow LED Core Charm (Mounted at chest front via core_pivot)
    const chestFrontPt = torsoSpec.evalSurfaceAt(L.bodyHalfL * 0.76, 0, -0.008 * S);
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', duckBodyPivot, [0, chestFrontPt[1] - 0.065 * S, chestFrontPt[2] + 0.045 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ledCollarGeo = makeLatheProfile([
        [0, -0.012 * S],
        [0.044 * S, -0.012 * S],
        [0.048 * S, 0.004 * S],
        [0.038 * S, 0.010 * S],
        [0, 0.010 * S]
    ], lodSeg(16, 10));
    const ledCollar = makeMesh('duck_chest_led_bezel', ledCollarGeo, matBrass);
    ledCollar.rotation.x = Math.PI * 0.5;
    const ledGem = makeMesh('duck_chest_led_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0))), matLedGlow, false);
    ledGem.scale.set(1.0, 1.0, 0.55);
    ledGem.position.set(0, 0, 0.008 * S);
    corePivot.add(ledCollar, ledGem);

    // 3. Sculpted Folded Vinyl Wings (Left & Right Flanks)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const flankAnchor = torsoSpec.evalSurfaceAt(0.01 * S, sgn * Math.PI * 0.52, -0.016 * S);
        const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${tag}_pivot`, duckBodyPivot, flankAnchor, {
            role: 'wing_flap',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: sgn > 0 ? [-8, 28] : [-28, 8] }
        }));
        const wingOffset = makeOffsetGroup(wingPivot, `wing_${tag}_offset`, {
            rot: [0.08, sgn * -0.14, sgn * -0.10],
            pos: [0, 0, 0]
        });

        const wingPath = [
            [sgn * -0.008 * S, 0.012 * S, 0.125 * S],
            [sgn * 0.036 * S, 0.004 * S, 0.015 * S],
            [sgn * 0.044 * S, -0.010 * S, -0.105 * S],
            [sgn * 0.026 * S, 0.008 * S, -0.215 * S]
        ];
        const wingStations = [
            { t: 0.0, profile: 'circle', scaleX: 0.026 * S, scaleY: 0.042 * S },
            { t: 0.34, profile: 'circle', scaleX: 0.042 * S, scaleY: 0.082 * S },
            { t: 0.72, profile: 'circle', scaleX: 0.036 * S, scaleY: 0.072 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.016 * S, scaleY: 0.028 * S }
        ];
        const wingMain = makeMesh(`duck_wing_${tag}_main`, makeLoftSurface(wingPath, wingStations, {
            tubularSeg: lodSeg(14, 8), radialSeg: lodSeg(14, 10),
            normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        }), matVinyl);
        wingOffset.add(wingMain);

        for (let fi = 0; fi < 2; fi++) {
            const fY = (fi === 0 ? 0.022 : -0.018) * S;
            const fZ = (-0.155 - fi * 0.022) * S;
            const featherTip = makeMesh(
                `duck_wing_${tag}_feather_${fi + 1}`,
                makeRoundedBox(0.030 * S, 0.038 * S, 0.092 * S, 0.014 * S, 2, 2.5),
                matVinyl
            );
            featherTip.position.set(sgn * (0.032 - fi * 0.006) * S, fY, fZ);
            featherTip.rotation.set(0.14 - fi * 0.16, sgn * -0.18, 0);
            wingOffset.add(featherTip);
        }
    }

    // 4. Smooth Neck Bridge & Articulated Vinyl Head
    const zNeck = L.bodyHalfL * 0.56;
    const neckSlice = torsoSpec.evalAtZ(zNeck);
    const neckBaseY = neckSlice.topY - 0.042 * S;
    const headPivotY = neckBaseY + L.neckH * 0.72;
    const headPivotZ = zNeck + 0.025 * S;

    const neckGeo = makeLatheProfile([
        [0, -0.025 * S],
        [0.138 * S * plumpness, -0.025 * S],
        [0.122 * S * plumpness, L.neckH * 0.25],
        [0.104 * S, L.neckH * 0.65],
        [0.112 * S, L.neckH * 1.15],
        [0, L.neckH * 1.15]
    ], lodSeg(20, 12));
    const neckMesh = makeMesh('duck_neck_bridge', neckGeo, matVinyl);
    neckMesh.position.set(0, neckBaseY, headPivotZ - 0.010 * S);
    duckBodyPivot.add(neckMesh);

    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', duckBodyPivot, [0, headPivotY, headPivotZ], {
        role: 'head_look',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-15, 15] }
    }));

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('duck_head_vinyl', makeVinylHead(L.headH, lodSeg(24, 16)), matVinyl));
    headMesh.position.set(0, headCenterY, 0);
    headPivot.add(headMesh);

    // 5. Sculpted Spoon-Shaped Orange Duck Bill (Upper + Lower + Nostrils)
    const billAnchor = evalVinylHeadPoint(L.headH, 0, -14, -0.024 * S);
    const billGroup = makeOffsetGroup(headPivot, 'duck_bill_group', {
        pos: [0, headCenterY + billAnchor[1], billAnchor[2]],
        rot: [0, 0, 0]
    });

    const upperBillProfile = [
        [-1.0, -0.12], [-0.88, 0.45], [-0.45, 0.92], [0.0, 1.0],
        [0.45, 0.92], [0.88, 0.45], [1.0, -0.12], [0.65, -0.32],
        [0.0, -0.36], [-0.65, -0.32]
    ];
    const upperBillPath = [
        [0, 0.012 * S, -0.012 * S],
        [0, 0.006 * S, 0.048 * S],
        [0, 0.002 * S, 0.105 * S],
        [0, 0.014 * S, 0.148 * S]
    ];
    const upperBillStations = [
        { t: 0.0, profile: upperBillProfile, scaleX: 0.072 * S, scaleY: 0.036 * S },
        { t: 0.38, profile: upperBillProfile, scaleX: 0.082 * S, scaleY: 0.028 * S },
        { t: 0.78, profile: upperBillProfile, scaleX: 0.076 * S, scaleY: 0.022 * S },
        { t: 1.0, profile: upperBillProfile, scaleX: 0.036 * S, scaleY: 0.012 * S }
    ];
    const upperBillMesh = markNamedPart(makeMesh('duck_bill_upper', makeLoftSurface(upperBillPath, upperBillStations, {
        tubularSeg: lodSeg(14, 8), radialSeg: lodSeg(16, 10),
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    }), matBill));
    billGroup.add(upperBillMesh);

    const lowerBillPath = [
        [0, -0.014 * S, -0.008 * S],
        [0, -0.022 * S, 0.045 * S],
        [0, -0.016 * S, 0.095 * S],
        [0, -0.006 * S, 0.126 * S]
    ];
    const lowerBillStations = [
        { t: 0.0, profile: 'circle', scaleX: 0.058 * S, scaleY: 0.020 * S },
        { t: 0.45, profile: 'circle', scaleX: 0.062 * S, scaleY: 0.018 * S },
        { t: 0.82, profile: 'circle', scaleX: 0.048 * S, scaleY: 0.014 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.022 * S, scaleY: 0.008 * S }
    ];
    const lowerBillMesh = markNamedPart(makeMesh('duck_bill_lower', makeLoftSurface(lowerBillPath, lowerBillStations, {
        tubularSeg: lodSeg(12, 8), radialSeg: lodSeg(14, 10),
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    }), matBill));
    billGroup.add(lowerBillMesh);

    const nostrilGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const sgn of [-1, 1]) {
        const nostril = makeMesh(`duck_nostril_${sgn > 0 ? 'l' : 'r'}`, nostrilGeo, matPlinthTrim);
        nostril.scale.set(0.85, 0.55, 1.35);
        nostril.position.set(sgn * 0.022 * S, 0.032 * S, 0.036 * S);
        billGroup.add(nostril);
    }
    nostrilGeo.dispose();

    // 6. Glossy Stylized Eyes & Rosy Vinyl Blush
    const blushGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyePt = evalVinylHeadPoint(L.headH, sgn * 33, 12, -0.006 * S);
        const eyeRes = buildStylizedEye(`duck_eye_${tag}`, {
            radius: L.rEye,
            irisColor: '#1B1512',
            scleraColor: '#FFFDF8',
            pupilShape: 'round',
            highlightStyle: 'anime_dual',
            depthScale: 0.68,
            showLash: true,
            showEyelid: false
        });
        eyeRes.group.position.set(eyePt[0], headCenterY + eyePt[1], eyePt[2]);
        eyeRes.group.rotation.set(-0.10, sgn * 0.50, 0);
        headPivot.add(eyeRes.group);

        const blushPt = evalVinylHeadPoint(L.headH, sgn * 48, -9, 0.001 * S);
        const blushMesh = makeMesh(`duck_blush_${tag}`, blushGeo, matBlush, false);
        blushMesh.scale.set(1.25, 0.68, 0.24);
        blushMesh.position.set(blushPt[0], headCenterY + blushPt[1], blushPt[2]);
        blushMesh.rotation.set(0.12, sgn * 0.78, 0);
        headPivot.add(blushMesh);
    }
    blushGeo.dispose();

    // 7. Asymmetric 3-Lock Sculpted Crown Tuft (Hero Asymmetry)
    const tuftRoot = evalVinylHeadPoint(L.headH, 12, 84, -0.015 * S);
    const tuftConfigs = [
        { dx: 0.0, dz: 0.012, h: 0.088, sweepX: 0.028, sweepZ: -0.042, r0: 0.024 },
        { dx: -0.018, dz: -0.006, h: 0.072, sweepX: -0.012, sweepZ: -0.056, r0: 0.020 },
        { dx: 0.020, dz: -0.010, h: 0.060, sweepX: 0.042, sweepZ: -0.036, r0: 0.017 }
    ];
    for (let ti = 0; ti < tuftConfigs.length; ti++) {
        const tc = tuftConfigs[ti];
        const bx = tuftRoot[0] + tc.dx * S;
        const by = headCenterY + tuftRoot[1];
        const bz = tuftRoot[2] + tc.dz * S;
        const tGeo = makeTaperedTube([
            [bx, by, bz],
            [bx + tc.sweepX * 0.45 * S, by + tc.h * 0.68 * S, bz + tc.sweepZ * 0.40 * S],
            [bx + tc.sweepX * S, by + tc.h * S, bz + tc.sweepZ * S]
        ], [tc.r0 * S, tc.r0 * 0.72 * S, 0.006 * S], lodSeg(10, 6), lodSeg(10, 8), { capEnds: true });
        headPivot.add(makeMesh(`duck_crown_tuft_${ti + 1}`, tGeo, matVinyl));
    }

    // 8. Optional Golden Rubber Bath Crown (Asymmetric Jaunty Tilt)
    if (hasCrown) {
        const crownOffset = makeOffsetGroup(headPivot, 'duck_crown_offset', {
            pos: [-0.032 * S, headCenterY + L.headH * 0.45, -0.008 * S],
            rot: [0.06, -0.14, 0.22]
        });
        const crownBandGeo = makeLatheProfile([
            [0, 0],
            [0.068 * S, 0],
            [0.078 * S, 0.044 * S],
            [0.062 * S, 0.044 * S],
            [0.054 * S, 0.010 * S],
            [0, 0.010 * S]
        ], lodSeg(18, 12));
        crownOffset.add(markNamedPart(makeMesh('duck_crown_band', crownBandGeo, matBrass)));

        const prongGeo = new THREE.ConeGeometry(0.017 * S, 0.044 * S, 8);
        const pearlGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
        const prongCount = 5;
        for (let pi = 0; pi < prongCount; pi++) {
            const ang = (pi / prongCount) * Math.PI * 2;
            const px = Math.cos(ang) * 0.066 * S;
            const pz = Math.sin(ang) * 0.066 * S;
            const prong = makeMesh(`duck_crown_prong_${pi + 1}`, prongGeo, matBrass);
            prong.position.set(px, 0.060 * S, pz);
            prong.rotation.set(Math.sin(ang) * 0.18, 0, -Math.cos(ang) * 0.18);
            const pearl = makeMesh(`duck_crown_pearl_${pi + 1}`, pearlGeo, matRingStripe);
            pearl.position.set(px * 1.08, 0.084 * S, pz * 1.08);
            crownOffset.add(prong, pearl);
        }
        prongGeo.dispose();
        pearlGeo.dispose();
    }

    // 9. Optional Inflatable Striped Swim Ring
    if (hasSwimRing) {
        const rSwimMajor = Math.max(L.bodyRx, L.bodyHalfL * 0.88) + 0.058 * S;
        const swimY = midSlice.botY + L.rSwimTube * 0.96;
        const swimRingGeo = new THREE.TorusGeometry(rSwimMajor, L.rSwimTube, lodSeg(14, 10), lodSeg(30, 18));
        const swimRingMesh = markNamedPart(makeMesh('duck_swim_ring_main', swimRingGeo, matRingBase));
        swimRingMesh.rotation.x = Math.PI * 0.5;
        swimRingMesh.position.set(0, swimY, -0.01 * S);
        duckBodyPivot.add(swimRingMesh);

        const stripeGeo = new THREE.TorusGeometry(L.rSwimTube * 1.035, 0.014 * S, 8, 16);
        for (let si = 0; si < 4; si++) {
            const ang = (si * Math.PI * 0.5) + Math.PI * 0.25;
            const stripe = makeMesh(`duck_swim_stripe_${si + 1}`, stripeGeo, matRingStripe);
            stripe.position.set(Math.cos(ang) * rSwimMajor, swimY, -0.01 * S + Math.sin(ang) * rSwimMajor);
            stripe.rotation.y = -ang;
            duckBodyPivot.add(stripe);
        }
        stripeGeo.dispose();

        const valveGeo = makeLatheProfile([
            [0, 0],
            [0.014 * S, 0],
            [0.014 * S, 0.018 * S],
            [0.018 * S, 0.022 * S],
            [0, 0.022 * S]
        ], 10);
        const valveMesh = makeMesh('duck_swim_valve', valveGeo, matRingStripe);
        valveMesh.position.set(-rSwimMajor * 0.72, swimY + L.rSwimTube * 0.88, -0.01 * S - rSwimMajor * 0.68);
        valveMesh.rotation.set(-0.25, 0, 0.22);
        duckBodyPivot.add(valveMesh);
    }

    // 10. Resting Soap Foam Bubbles on Tray + Optional Orbiting Soap Bubble Halo
    const restingBubbleSpecs = [
        { x: 0.28, z: 0.26, r: 0.036 },
        { x: 0.23, z: 0.30, r: 0.024 },
        { x: -0.27, z: -0.22, r: 0.032 }
    ];
    const unitBubbleGeo = new THREE.SphereGeometry(1, lodSeg(14, 10), lodSeg(12, 8));
    for (let bi = 0; bi < restingBubbleSpecs.length; bi++) {
        const bs = restingBubbleSpecs[bi];
        const bMesh = makeMesh(`bath_foam_bubble_${bi + 1}`, unitBubbleGeo, matBubble, false);
        bMesh.scale.setScalar(bs.r * S);
        bMesh.position.set(bs.x * S, waterY + bs.r * 0.72 * S, bs.z * S);
        animGroup.add(bMesh);
    }

    if (hasBubbleOrbit) {
        const orbitCenterY = bodyPivotY + L.bodyRy * 1.15;
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, orbitCenterY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.75 }
        }));
        const orbitBubbleSpecs = [
            { ang: 0.25, rad: 0.44, dy: 0.10, r: 0.044 },
            { ang: 1.35, rad: 0.47, dy: 0.28, r: 0.032 },
            { ang: 2.45, rad: 0.43, dy: -0.02, r: 0.038 },
            { ang: 3.55, rad: 0.48, dy: 0.20, r: 0.028 },
            { ang: 4.65, rad: 0.45, dy: 0.06, r: 0.040 },
            { ang: 5.60, rad: 0.42, dy: 0.24, r: 0.024 }
        ];
        for (let oi = 0; oi < orbitBubbleSpecs.length; oi++) {
            const ob = orbitBubbleSpecs[oi];
            const orbMesh = makeMesh(`bath_orbit_bubble_${oi + 1}`, unitBubbleGeo, matBubble, false);
            orbMesh.scale.setScalar(ob.r * S);
            orbMesh.position.set(Math.cos(ob.ang) * ob.rad * S, ob.dy * S, Math.sin(ob.ang) * ob.rad * S);
            orbMesh.userData.allowFloat = true;
            ringPivot.add(orbMesh);
        }
    }
    unitBubbleGeo.dispose();

    // 11. Sockets & Analytical Colliders
    const labelY = bodyPivotY + headPivotY + L.headH + (hasCrown ? 0.18 * S : 0.12 * S);
    addSocket('label_anchor', animGroup, [0, labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('head_top', headPivot, [0, headCenterY + L.headH * 0.50, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });

    addAutoCollider(plinthMesh, { name: 'col_bath_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(bodyMesh, { name: 'col_duck_body', type: 'capsule', parentNode: duckBodyPivot, axis: 'z', layer: 'prop' });
    addAutoCollider(headMesh, { name: 'col_duck_head', type: 'sphere', parentNode: headPivot, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}
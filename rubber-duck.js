// Asset: rubber_duck | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Vinyl chibi rubber duck collectible showcase with bath-ring plinth, sculpted bill, stylized eyes, and optional crown.
// Rig: handheld_showcase | Pivot: bottom-center | Align: auto-bottom

export const meta = {
    id: 'rubber_duck',
    name: 'Vinyl Rubber Duck',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'vinyl_collectible', 'bath_toy'],
    sceneTags: ['rubber_duck', 'duck', 'bath_toy', 'vinyl_chibi', 'collectible', 'ecommerce'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_yellow', options: ['classic_yellow', 'bubblegum_pink', 'mint_bath', 'royal_black'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyChubbiness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasBathRing: { type: 'boolean', group: 'structure', default: true },
        hasCrownAccessory: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Bath Duck',
            values: { colorway: 'classic_yellow', accentColor: '', bodyChubbiness: 1.0, hasBathRing: true, hasCrownAccessory: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Mint Duck',
            values: { colorway: 'mint_bath', accentColor: '', bodyChubbiness: 0.88, hasBathRing: false, hasCrownAccessory: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Royal Bath King',
            values: { colorway: 'classic_yellow', accentColor: '#FF9E2C', bodyChubbiness: 1.15, hasBathRing: true, hasCrownAccessory: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Midnight Neon Duck',
            values: { colorway: 'royal_black', accentColor: '#00E5FF', bodyChubbiness: 1.0, hasBathRing: true, hasCrownAccessory: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bubblegum Princess',
            values: { colorway: 'bubblegum_pink', accentColor: '#FF3B6B', bodyChubbiness: 1.08, hasBathRing: false, hasCrownAccessory: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['soap_dispenser_bottle', 'bath_sponge_caddy', 'ceramic_bathtub_mini', 'vinyl_frog_toy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeBeveledExtrude, makeTaperedTube, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, buildStylizedEye, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_yellow', 'bubblegum_pink', 'mint_bath', 'royal_black'], 'classic_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyChubbiness = clamp(options.bodyChubbiness, 0.85, 1.18, 1.0);
    const hasBathRing = options.hasBathRing !== undefined ? Boolean(options.hasBathRing) : true;
    const hasCrownAccessory = Boolean(options.hasCrownAccessory);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyChubbiness, hasBathRing, hasCrownAccessory, nightMode, scale: S });

    const PALETTES = {
        classic_yellow: { vinyl: '#FFD23F', bill: '#FF7A2F', ribbon: '#C93B4B', metal: '#D4A24C', plinth: '#252A34', water: '#7AD7F0', iris: '#1E242E', glow: '#FF9E2C' },
        bubblegum_pink: { vinyl: '#FF8FB1', bill: '#FFA94D', ribbon: '#2F6FD6', metal: '#E5B85C', plinth: '#2B2430', water: '#9BE7FF', iris: '#2B1E34', glow: '#FF3B6B' },
        mint_bath: { vinyl: '#7BE0C3', bill: '#FF8A47', ribbon: '#E0565B', metal: '#D4A24C', plinth: '#233036', water: '#8FD3F4', iris: '#1B2D2A', glow: '#00E5FF' },
        royal_black: { vinyl: '#2E333E', bill: '#D4A24C', ribbon: '#C93B4B', metal: '#E2B45A', plinth: '#1C2028', water: '#5AC8FA', iris: '#00B8D4', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        chub: bodyChubbiness,
        plinthH: hasBathRing ? 0.14 * S : 0,
        rPlinth: 0.48 * S,
        duckBaseY: hasBathRing ? 0.14 * S : 0,
        bodyCenterY: (hasBathRing ? 0.14 * S : 0) + 0.27 * S,
        bodyHalfL: 0.42 * S,
        bodyRx: 0.28 * S * bodyChubbiness,
        bodyRy: 0.24 * S * (0.94 + 0.06 * bodyChubbiness),
        neckX: 0,
        neckY: (hasBathRing ? 0.14 * S : 0) + 0.46 * S,
        neckZ: 0.17 * S,
        rNeck: 0.135 * S,
        headY: (hasBathRing ? 0.14 * S : 0) + 0.67 * S,
        headZ: 0.19 * S,
        rHead: 0.225 * S * (0.95 + 0.05 * bodyChubbiness),
        billBaseY: -0.025 * S,
        billBaseZ: 0.195 * S * (0.95 + 0.05 * bodyChubbiness),
        billLen: 0.165 * S
    });

    const matVinyl = makeMat('mat_duck_vinyl', 'primary_surface', {
        color: pal.vinyl, roughness: 0.38, metalness: 0.04, hdrClearcoat: 0.55, aoMode: 'warm'
    });
    const matBill = makeMat('mat_duck_bill', 'organic_skin', {
        color: pal.bill, roughness: 0.34, metalness: 0.04, hdrClearcoat: 0.45, aoMode: 'warm'
    });
    const matBlush = makeMat('mat_duck_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.48, metalness: 0.02, aoMode: 'warm'
    });
    const matRibbon = makeMat('mat_duck_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_duck_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_duck_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matWater = makeMat('mat_duck_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.08, transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_duck_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_duck_vinyl) matByName.mat_duck_vinyl.color.set(p.vinyl);
        if (matByName.mat_duck_bill) matByName.mat_duck_bill.color.set(p.bill);
        if (matByName.mat_duck_ribbon) matByName.mat_duck_ribbon.color.set(p.ribbon);
        if (matByName.mat_duck_metal) matByName.mat_duck_metal.color.set(p.metal);
        if (matByName.mat_duck_plinth) matByName.mat_duck_plinth.color.set(p.plinth);
        if (matByName.mat_duck_water) matByName.mat_duck_water.color.set(p.water);
        if (matByName.mat_duck_glow) {
            matByName.mat_duck_glow.color.set(g);
            setDayEmissive(matByName.mat_duck_glow, g, 0.28);
            setNightEmissive(matByName.mat_duck_glow, g, 1.45);
        }
    });

    // 1. Optional Collector Bath-Ring Plinth, Plaque & Orbiting Soap Bubbles
    if (hasBathRing) {
        const plinthGeo = makeLatheProfile([
            [0, 0],
            [L.rPlinth * 0.94, 0],
            [L.rPlinth, 0.025 * S],
            [L.rPlinth, L.plinthH * 0.68],
            [L.rPlinth * 0.95, L.plinthH * 0.92],
            [L.rPlinth * 0.88, L.plinthH],
            [0, L.plinthH]
        ], lodSeg(32, 16));
        const plinth = markNamedPart(makeMesh('duck_bath_plinth', plinthGeo, matPlinth));
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (let i = 0; i < 4; i++) {
            const ang = (i + 0.5) * Math.PI * 0.5;
            const foot = makeMesh(`duck_plinth_foot_${i + 1}`, footGeo, matMetal);
            foot.position.set(Math.cos(ang) * L.rPlinth * 0.78, 0.012 * S, Math.sin(ang) * L.rPlinth * 0.78);
            foot.rotation.y = -ang;
            animGroup.add(foot);
        }
        footGeo.dispose();

        const rimRingGeo = new THREE.TorusGeometry(L.rPlinth * 0.91, 0.014 * S, lodSeg(10, 6), lodSeg(32, 16));
        const rimRing = makeMesh('duck_plinth_brass_rim', rimRingGeo, matMetal);
        rimRing.rotation.x = Math.PI * 0.5;
        rimRing.position.set(0, L.plinthH - 0.008 * S, 0);
        animGroup.add(rimRing);
        rimRingGeo.dispose();

        const waterGeo = makeLatheProfile([
            [0, 0],
            [L.rPlinth * 0.86, 0],
            [L.rPlinth * 0.89, 0.018 * S],
            [L.rPlinth * 0.82, 0.036 * S],
            [L.rPlinth * 0.68, 0.024 * S],
            [L.rPlinth * 0.54, 0.038 * S],
            [L.rPlinth * 0.36, 0.022 * S],
            [0, 0.020 * S]
        ], lodSeg(28, 16));
        const waterRing = markNamedPart(makeMesh('duck_water_ripple_ring', waterGeo, matWater, false));
        waterRing.position.set(0, L.plinthH - 0.004 * S, 0);
        animGroup.add(waterRing);

        const plaqueHousing = markNamedPart(makeMesh('duck_plaque_bezel', makeRoundedBox(0.30 * S, 0.088 * S, 0.040 * S, 0.010 * S, 2, 2.55), matMetal));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.012 * S, [0, -0.006 * S, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_duck_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141922';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.metal;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('RUBBER DUCK', w * 0.5, h * 0.40, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('VINYL SERIES · NO. 01', w * 0.5, h * 0.72, w - 72);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('duck_plaque_face', plaqueHousing, matPlaque, [0.26 * S, 0.064 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bodyCenterY + 0.04 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.7 }
        }));
        const bubbleSpecs = [
            { ang: 0.55, rOrb: 0.44 * S, dy: -0.06 * S, rBub: 0.044 * S },
            { ang: 1.65, rOrb: 0.47 * S, dy: 0.14 * S, rBub: 0.032 * S },
            { ang: 2.75, rOrb: 0.45 * S, dy: 0.02 * S, rBub: 0.050 * S },
            { ang: 3.95, rOrb: 0.46 * S, dy: 0.18 * S, rBub: 0.028 * S },
            { ang: 5.20, rOrb: 0.43 * S, dy: -0.02 * S, rBub: 0.038 * S }
        ];
        for (let i = 0; i < bubbleSpecs.length; i++) {
            const b = bubbleSpecs[i];
            const bGeo = new THREE.SphereGeometry(b.rBub, lodSeg(14, 10), lodSeg(10, 8));
            const bubble = makeMesh(`duck_soap_bubble_${i + 1}`, bGeo, matWater, false);
            bubble.position.set(Math.cos(b.ang) * b.rOrb, b.dy, Math.sin(b.ang) * b.rOrb);
            bubble.userData.allowFloat = true;
            ringPivot.add(bubble);
            bGeo.dispose();
        }
    }

    // 2. Sculpted Vinyl Duck Body (Lofted Plump Belly -> Saddle Back -> Upturned Tail)
    const bodyPath = [
        [0, L.bodyCenterY + 0.16 * S, -L.bodyHalfL * 1.06],
        [0, L.bodyCenterY + 0.07 * S, -L.bodyHalfL * 0.82],
        [0, L.bodyCenterY + 0.01 * S, -L.bodyHalfL * 0.46],
        [0, L.bodyCenterY - 0.02 * S, -L.bodyHalfL * 0.05],
        [0, L.bodyCenterY + 0.01 * S, L.bodyHalfL * 0.42],
        [0, L.bodyCenterY + 0.04 * S, L.bodyHalfL * 0.78],
        [0, L.bodyCenterY + 0.03 * S, L.bodyHalfL * 0.96]
    ];
    const bodyStations = [
        { t: 0.00, profile: 'circle', scaleX: 0.022 * S, scaleY: 0.018 * S },
        { t: 0.12, profile: 'circle', scaleX: L.bodyRx * 0.34, scaleY: L.bodyRy * 0.30 },
        { t: 0.28, profile: 'circle', scaleX: L.bodyRx * 0.80, scaleY: L.bodyRy * 0.76 },
        { t: 0.48, profile: 'circle', scaleX: L.bodyRx * 1.00, scaleY: L.bodyRy * 0.98 },
        { t: 0.68, profile: 'circle', scaleX: L.bodyRx * 0.96, scaleY: L.bodyRy * 1.02 },
        { t: 0.86, profile: 'circle', scaleX: L.bodyRx * 0.74, scaleY: L.bodyRy * 0.84 },
        { t: 0.95, profile: 'circle', scaleX: L.bodyRx * 0.42, scaleY: L.bodyRy * 0.52 },
        { t: 1.00, profile: 'circle', scaleX: 0.030 * S, scaleY: 0.030 * S }
    ];
    const bodyGeo = makeLoftSurface(bodyPath, bodyStations, {
        tubularSeg: lodSeg(28, 16), radialSeg: lodSeg(24, 14),
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const bodyMesh = markNamedPart(makeMesh('duck_vinyl_body', bodyGeo, matVinyl));
    animGroup.add(bodyMesh);

    // Flattened bottom keel pad + brass squeaker whistle plug (ensures flat resting & authentic toy detail)
    const keelGeo = makeLatheProfile([
        [0, 0],
        [L.bodyRx * 0.66, 0],
        [L.bodyRx * 0.76, 0.022 * S],
        [L.bodyRx * 0.62, 0.055 * S],
        [0, 0.055 * S]
    ], lodSeg(20, 12), [1.0, 1.0, 1.24]);
    const keelPad = makeMesh('duck_bottom_keel', keelGeo, matVinyl);
    keelPad.position.set(0, L.duckBaseY + 0.012 * S, -0.01 * S);
    animGroup.add(keelPad);

    const squeakerGeo = makeLatheProfile([
        [0, 0],
        [0.048 * S, 0],
        [0.052 * S, 0.010 * S],
        [0.036 * S, 0.020 * S],
        [0, 0.020 * S]
    ], lodSeg(14, 10));
    const squeakerPlug = makeMesh('duck_squeaker_valve', squeakerGeo, matMetal);
    squeakerPlug.position.set(0, L.duckBaseY + 0.006 * S, -0.02 * S);
    animGroup.add(squeakerPlug);

    // Sculpted tail-feather crest on upturned tail for crisp back_34 & top_down silhouette
    const tailFeatherGeo = makeTaperedTube([
        [0, L.bodyCenterY + 0.11 * S, -L.bodyHalfL * 0.72],
        [0, L.bodyCenterY + 0.17 * S, -L.bodyHalfL * 0.94],
        [0, L.bodyCenterY + 0.22 * S, -L.bodyHalfL * 1.08]
    ], [0.048 * S, 0.036 * S, 0.012 * S], lodSeg(10, 6), lodSeg(10, 6), { profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true });
    animGroup.add(makeMesh('duck_tail_crest', tailFeatherGeo, matVinyl));

    // 3. Sculpted Side Wings (Embossed Vinyl Teardrop + Layered Feather Ridges)
    const wingPts = [
        [-0.21 * S, -0.02 * S],
        [-0.17 * S, 0.04 * S],
        [-0.08 * S, 0.095 * S],
        [0.05 * S, 0.105 * S],
        [0.16 * S, 0.068 * S],
        [0.20 * S, 0.005 * S],
        [0.15 * S, -0.065 * S],
        [0.03 * S, -0.092 * S],
        [-0.10 * S, -0.075 * S],
        [-0.18 * S, -0.048 * S]
    ];
    const wingBaseGeo = makeBeveledExtrude(wingPts, 0.048 * S, 0.018 * S, {
        axis: 'x', cornerRadius: 0.022 * S, cornerSegments: 3, bevelSegments: 3
    });
    const wingRidgePts = [
        [-0.14 * S, -0.01 * S],
        [-0.04 * S, 0.042 * S],
        [0.09 * S, 0.038 * S],
        [0.12 * S, -0.005 * S],
        [0.06 * S, -0.040 * S],
        [-0.08 * S, -0.035 * S]
    ];
    const wingRidgeGeo = makeBeveledExtrude(wingRidgePts, 0.024 * S, 0.010 * S, {
        axis: 'x', cornerRadius: 0.014 * S, cornerSegments: 2, bevelSegments: 2
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, animGroup, [sgn * (L.bodyRx * 0.88), L.bodyCenterY + 0.01 * S, -0.02 * S], {
            role: 'wing_flap', order: 'XYZ', axes: ['z', 'y'], limitsDeg: { z: sgn > 0 ? [-15, 32] : [-32, 15], y: [-18, 18] }
        }));
        const wingOffset = makeOffsetGroup(wingPivot, `wing_${side}_offset`, {
            rot: [0.06, sgn * 0.14, sgn * -0.14], pos: [0, 0, 0]
        });
        wingOffset.add(makeMesh(`duck_wing_${side}`, wingBaseGeo, matVinyl));
        const ridgeTop = makeMesh(`duck_wing_ridge_${side}`, wingRidgeGeo, matVinyl);
        ridgeTop.position.set(sgn * 0.026 * S, 0.014 * S, -0.012 * S);
        wingOffset.add(ridgeTop);

        const featherAccent = makeMesh(`duck_wing_tip_${side}`, makeTaperedTube([
            [sgn * 0.020 * S, -0.025 * S, 0.05 * S],
            [sgn * 0.028 * S, -0.032 * S, -0.06 * S],
            [sgn * 0.016 * S, -0.018 * S, -0.16 * S]
        ], [0.022 * S, 0.026 * S, 0.012 * S], 8, 8, { capEnds: true }), matVinyl);
        wingOffset.add(featherAccent);
    }

    // 4. Tapered Vinyl Neck, Bath Ribbon Collar, Bow & Night-Light Heart Emblem (core_pivot)
    const neckGeo = makeLatheProfile([
        [0, -0.05 * S],
        [L.rNeck * 1.28, -0.05 * S],
        [L.rNeck * 1.06, 0.04 * S],
        [L.rNeck * 0.94, 0.14 * S],
        [L.rNeck * 1.02, 0.22 * S],
        [0, 0.22 * S]
    ], lodSeg(20, 12));
    const neckMesh = makeMesh('duck_vinyl_neck', neckGeo, matVinyl);
    neckMesh.position.set(L.neckX, L.neckY, L.neckZ);
    neckMesh.rotation.x = 0.08;
    animGroup.add(neckMesh);

    const collarTorusGeo = new THREE.TorusGeometry(L.rNeck * 1.04, 0.026 * S, lodSeg(10, 6), lodSeg(24, 14));
    const collarBand = markNamedPart(makeMesh('duck_ribbon_collar', collarTorusGeo, matRibbon));
    collarBand.rotation.x = Math.PI * 0.5 + 0.14;
    collarBand.position.set(0, L.neckY + 0.052 * S, L.neckZ + 0.008 * S);
    animGroup.add(collarBand);
    collarTorusGeo.dispose();

    // Front bow loops + knot + asymmetric back ribbon tails
    const bowLoopGeo = makeSmoothBlob(0.052 * S, { wSeg: 12, hSeg: 10, amp: 0.04, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.55, seed: 11 });
    for (const sx of [-1, 1]) {
        const loop = makeMesh(`duck_bow_loop_${sx > 0 ? 'l' : 'r'}`, bowLoopGeo, matRibbon);
        loop.position.set(sx * 0.068 * S, L.neckY + 0.036 * S, L.neckZ + L.rNeck * 1.06);
        loop.rotation.set(0.15, sx * -0.28, sx * 0.18);
        animGroup.add(loop);
    }
    bowLoopGeo.dispose();

    const bowKnot = makeMesh('duck_bow_knot', makeRoundedBox(0.046 * S, 0.042 * S, 0.038 * S, 0.014 * S, 2, 2.4), matRibbon);
    bowKnot.position.set(0, L.neckY + 0.036 * S, L.neckZ + L.rNeck * 1.12);
    animGroup.add(bowKnot);

    const ribbonTailL = makeMesh('duck_ribbon_tail_l', makeTaperedTube([
        [0.03 * S, L.neckY + 0.058 * S, L.neckZ - L.rNeck * 0.92],
        [0.08 * S, L.neckY - 0.010 * S, L.neckZ - L.rNeck * 1.35],
        [0.12 * S, L.neckY - 0.082 * S, L.neckZ - L.rNeck * 1.65]
    ], [0.022 * S, 0.028 * S, 0.018 * S], 10, 8, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0], capEnds: true }), matRibbon);
    const ribbonTailR = makeMesh('duck_ribbon_tail_r', makeTaperedTube([
        [-0.02 * S, L.neckY + 0.056 * S, L.neckZ - L.rNeck * 0.92],
        [-0.05 * S, L.neckY - 0.015 * S, L.neckZ - L.rNeck * 1.28],
        [-0.04 * S, L.neckY - 0.068 * S, L.neckZ - L.rNeck * 1.50]
    ], [0.020 * S, 0.024 * S, 0.016 * S], 10, 8, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0], capEnds: true }), matRibbon);
    animGroup.add(ribbonTailL, ribbonTailR);

    // Chest Brass Tag + Localized Night-Light Energy Core (core_pivot)
    const tagBezel = makeMesh('duck_chest_tag_bezel', makeLatheProfile([
        [0, 0],
        [0.050 * S, 0],
        [0.054 * S, 0.012 * S],
        [0.046 * S, 0.022 * S],
        [0, 0.022 * S]
    ], lodSeg(16, 10)), matMetal);
    tagBezel.rotation.x = Math.PI * 0.5 + 0.22;
    tagBezel.position.set(0, L.neckY - 0.024 * S, L.neckZ + L.rNeck * 1.15);
    animGroup.add(tagBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.neckY - 0.028 * S, L.neckZ + L.rNeck * 1.24], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const coreGem = makeMesh('duck_chest_glow_gem', coreGemGeo, matGlow, false);
    coreGem.scale.set(1.0, 1.0, 0.55);
    corePivot.add(coreGem);

    // 5. Head Pivot, Sculpted Vinyl Head, Crown Feather Tufts, Iconic Two-Part Bill, Eyes & Blush
    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', animGroup, [0, L.headY, L.headZ], {
        role: 'head_look', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-38, 38], z: [-16, 16] }
    }));

    const headGeo = makeLatheProfile([
        [0, -L.rHead * 0.88],
        [L.rHead * 0.62, -L.rHead * 0.82],
        [L.rHead * 0.96, -L.rHead * 0.48],
        [L.rHead * 1.05, -L.rHead * 0.14],
        [L.rHead * 1.00, L.rHead * 0.24],
        [L.rHead * 0.86, L.rHead * 0.60],
        [L.rHead * 0.54, L.rHead * 0.88],
        [0, L.rHead * 0.98]
    ], lodSeg(28, 16), [1.02, 0.98, 1.04]);
    const headMesh = markNamedPart(makeMesh('duck_vinyl_head', headGeo, matVinyl));
    headPivot.add(headMesh);

    // Playful asymmetric crown feather curls
    const tuftSpecs = [
        { pts: [[0.00 * S, L.rHead * 0.86, 0.01 * S], [-0.02 * S, L.rHead * 1.12, -0.02 * S], [-0.05 * S, L.rHead * 1.18, -0.08 * S]], rad: [0.036 * S, 0.026 * S, 0.010 * S] },
        { pts: [[0.03 * S, L.rHead * 0.84, 0.03 * S], [0.06 * S, L.rHead * 1.06, 0.01 * S], [0.09 * S, L.rHead * 1.08, -0.04 * S]], rad: [0.028 * S, 0.020 * S, 0.009 * S] },
        { pts: [[-0.03 * S, L.rHead * 0.82, -0.03 * S], [-0.06 * S, L.rHead * 1.02, -0.07 * S], [-0.09 * S, L.rHead * 1.00, -0.12 * S]], rad: [0.024 * S, 0.018 * S, 0.008 * S] }
    ];
    for (let i = 0; i < tuftSpecs.length; i++) {
        const tf = tuftSpecs[i];
        const tGeo = makeTaperedTube(tf.pts, tf.rad, 8, 8, { capEnds: true });
        headPivot.add(makeMesh(`duck_head_tuft_${i + 1}`, tGeo, matVinyl));
    }

    // Iconic Two-Piece Sculpted Duck Bill (Upper Spoon + Cheerful Lower Bill + Nostril Dimples)
    const upperBillPath = [
        [0, L.billBaseY + 0.020 * S, L.billBaseZ - 0.035 * S],
        [0, L.billBaseY + 0.012 * S, L.billBaseZ + L.billLen * 0.25],
        [0, L.billBaseY + 0.002 * S, L.billBaseZ + L.billLen * 0.65],
        [0, L.billBaseY + 0.006 * S, L.billBaseZ + L.billLen * 0.94],
        [0, L.billBaseY + 0.008 * S, L.billBaseZ + L.billLen * 1.04]
    ];
    const upperBillStations = [
        { t: 0.00, profile: 'circle', scaleX: 0.098 * S, scaleY: 0.044 * S },
        { t: 0.25, profile: 'circle', scaleX: 0.114 * S, scaleY: 0.038 * S },
        { t: 0.65, profile: 'circle', scaleX: 0.118 * S, scaleY: 0.028 * S },
        { t: 0.92, profile: 'circle', scaleX: 0.086 * S, scaleY: 0.020 * S },
        { t: 1.00, profile: 'circle', scaleX: 0.022 * S, scaleY: 0.010 * S }
    ];
    const upperBillGeo = makeLoftSurface(upperBillPath, upperBillStations, {
        tubularSeg: lodSeg(18, 12), radialSeg: lodSeg(18, 12),
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    headPivot.add(markNamedPart(makeMesh('duck_bill_upper', upperBillGeo, matBill)));

    const lowerBillPath = [
        [0, L.billBaseY - 0.014 * S, L.billBaseZ - 0.030 * S],
        [0, L.billBaseY - 0.024 * S, L.billBaseZ + L.billLen * 0.30],
        [0, L.billBaseY - 0.018 * S, L.billBaseZ + L.billLen * 0.72],
        [0, L.billBaseY - 0.010 * S, L.billBaseZ + L.billLen * 0.92]
    ];
    const lowerBillStations = [
        { t: 0.00, profile: 'circle', scaleX: 0.082 * S, scaleY: 0.028 * S },
        { t: 0.35, profile: 'circle', scaleX: 0.092 * S, scaleY: 0.024 * S },
        { t: 0.78, profile: 'circle', scaleX: 0.072 * S, scaleY: 0.018 * S },
        { t: 1.00, profile: 'circle', scaleX: 0.020 * S, scaleY: 0.009 * S }
    ];
    const lowerBillGeo = makeLoftSurface(lowerBillPath, lowerBillStations, {
        tubularSeg: lodSeg(14, 10), radialSeg: lodSeg(14, 10),
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    headPivot.add(makeMesh('duck_bill_lower', lowerBillGeo, matBill));

    const nostrilGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const nostril = makeMesh(`duck_bill_nostril_${sx > 0 ? 'l' : 'r'}`, nostrilGeo, matPlinth);
        nostril.scale.set(0.8, 0.5, 1.3);
        nostril.position.set(sx * 0.028 * S, L.billBaseY + 0.044 * S, L.billBaseZ + L.billLen * 0.24);
        headPivot.add(nostril);
    }
    nostrilGeo.dispose();

    // Glossy Stylized Vinyl Eyes & Rosy Cheek Blush
    const blushGeo = makeSmoothBlob(0.042 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.25, scaleY: 0.76, scaleZ: 0.42, seed: 5 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeRes = buildStylizedEye(`duck_eye_${side}`, {
            radius: 0.050 * S, irisColor: pal.iris, scleraColor: '#FFFFFF',
            pupilShape: 'round', highlightStyle: 'anime_dual', depthScale: 0.62, showLash: true
        });
        eyeRes.group.position.set(sgn * (L.rHead * 0.46), L.rHead * 0.22, L.rHead * 0.86);
        eyeRes.group.rotation.set(-0.08, sgn * 0.36, 0);
        headPivot.add(eyeRes.group);

        const blush = makeMesh(`duck_cheek_blush_${side}`, blushGeo, matBlush);
        blush.position.set(sgn * (L.rHead * 0.66), -L.rHead * 0.05, L.rHead * 0.76);
        blush.rotation.set(0.05, sgn * 0.62, 0);
        headPivot.add(blush);
    }
    blushGeo.dispose();

    // 6. Optional Jaunty Bath-King Mini Crown (Asymmetric Hero Focal Accent)
    if (hasCrownAccessory) {
        const crownOffset = makeOffsetGroup(headPivot, 'duck_crown_offset', {
            rot: [-0.08, 0.14, -0.22], pos: [0.038 * S, L.rHead * 0.88, 0.012 * S]
        });
        const crownBandGeo = makeLatheProfile([
            [0, 0],
            [0.088 * S, 0],
            [0.094 * S, 0.022 * S],
            [0.104 * S, 0.056 * S],
            [0.092 * S, 0.060 * S],
            [0, 0.048 * S]
        ], lodSeg(20, 12));
        crownOffset.add(markNamedPart(makeMesh('duck_crown_band', crownBandGeo, matMetal)));

        const crownVelvetGeo = makeSmoothBlob(0.082 * S, { wSeg: 14, hSeg: 10, amp: 0.02, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 3 });
        const crownVelvet = makeMesh('duck_crown_velvet', crownVelvetGeo, matRibbon);
        crownVelvet.position.set(0, 0.046 * S, 0);
        crownOffset.add(crownVelvet);

        const prongGeo = makeLatheProfile([
            [0, 0],
            [0.018 * S, 0],
            [0.012 * S, 0.038 * S],
            [0.005 * S, 0.056 * S],
            [0, 0.058 * S]
        ], 8);
        const finialGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
        for (let i = 0; i < 5; i++) {
            const ang = (i / 5) * Math.PI * 2;
            const px = Math.sin(ang) * 0.094 * S;
            const pz = Math.cos(ang) * 0.094 * S;
            const prong = makeMesh(`duck_crown_prong_${i + 1}`, prongGeo, matMetal);
            prong.position.set(px, 0.048 * S, pz);
            prong.rotation.set(Math.cos(ang) * 0.16, 0, -Math.sin(ang) * 0.16);
            crownOffset.add(prong);

            const finial = makeMesh(`duck_crown_finial_${i + 1}`, finialGeo, matMetal);
            finial.position.set(Math.sin(ang) * 0.104 * S, 0.108 * S, Math.cos(ang) * 0.104 * S);
            crownOffset.add(finial);
        }
        prongGeo.dispose();
        finialGeo.dispose();

        const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
        const crownGem = makeMesh('duck_crown_front_gem', crownGemGeo, matGlow, false);
        crownGem.position.set(0, 0.036 * S, 0.100 * S);
        crownGem.scale.set(0.95, 1.15, 0.65);
        crownOffset.add(crownGem);
    }

    // 7. Standard Showcase Socket & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.headY + L.rHead + (hasCrownAccessory ? 0.24 * S : 0.16 * S), L.headZ], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addSocket('head_top', headPivot, [0, L.rHead * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_rubber_duck_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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
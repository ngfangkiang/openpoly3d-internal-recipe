// Asset: toothpaste_tube | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (commercial_product) | Rig: handheld_showcase
// Sculpted lofted squeeze-tube transitioning from round shoulder to heat-sealed crimp tail, dual cap styles, 512px front/back packaging decals, and optional retail display plinth.

export const meta = {
    id: 'toothpaste_tube',
    name: 'Mint Fresh Toothpaste Tube',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product', 'personal_care'],
    sceneTags: ['ecommerce', 'product', 'toothpaste', 'bathroom', 'clinical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arctic_mint', options: ['arctic_mint', 'charcoal_pro', 'berry_kids'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tubeHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.25, step: 0.05 },
        capStyle: { type: 'select', group: 'structure', default: 'flip_top', options: ['flip_top', 'screw_ribbed'] },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arctic Mint Hero', values: { colorway: 'arctic_mint', accentColor: '', tubeHeight: 1.05, capStyle: 'flip_top', hasDisplayStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Travel Berry Tube', values: { colorway: 'berry_kids', accentColor: '', tubeHeight: 0.85, capStyle: 'screw_ribbed', hasDisplayStand: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Pro Charcoal Family', values: { colorway: 'charcoal_pro', accentColor: '', tubeHeight: 1.25, capStyle: 'flip_top', hasDisplayStand: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Freshness Display', values: { colorway: 'arctic_mint', accentColor: '#00E5FF', tubeHeight: 1.10, capStyle: 'flip_top', hasDisplayStand: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ribbed Cap Charcoal', values: { colorway: 'charcoal_pro', accentColor: '#FF9E2C', tubeHeight: 1.0, capStyle: 'screw_ribbed', hasDisplayStand: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['electric_toothbrush', 'mouthwash_bottle', 'dental_floss_dispenser', 'bathroom_vanity_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arctic_mint', 'charcoal_pro', 'berry_kids'], 'arctic_mint');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tubeHeight = clamp(options.tubeHeight, 0.85, 1.25, 1.05);
    const capStyle = pick(options.capStyle, ['flip_top', 'screw_ribbed'], 'flip_top');
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tubeHeight, capStyle, hasDisplayStand, nightMode, scale: S });

    const PALETTES = {
        arctic_mint: {
            tube: '#EEF6F8',
            cap: '#DCE8EE',
            stripe: '#1E88E5',
            metal: '#B8C4D0',
            plinth: '#262E38',
            gel: '#36D6C3',
            glow: '#00E5FF',
            brandText: '#0D47A1',
            subText: '#00897B'
        },
        charcoal_pro: {
            tube: '#2C323B',
            cap: '#1E232A',
            stripe: '#D4A24C',
            metal: '#C8A862',
            plinth: '#1C2026',
            gel: '#48C9B0',
            glow: '#FF9E2C',
            brandText: '#F5E6C8',
            subText: '#D4A24C'
        },
        berry_kids: {
            tube: '#FFF4F7',
            cap: '#E85D75',
            stripe: '#C93B6B',
            metal: '#C4CCD6',
            plinth: '#2B2433',
            gel: '#FF7096',
            glow: '#FF3B6B',
            brandText: '#AD1457',
            subText: '#E85D75'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arctic_mint;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const totalTubeH = tubeHeight * S;
    const plinthH = hasDisplayStand ? 0.14 * S : 0;
    const capH = (capStyle === 'flip_top' ? 0.165 : 0.155) * S;
    const rCap = (capStyle === 'flip_top' ? 0.142 : 0.122) * S;
    const rNeck = 0.108 * S;
    const rShoulder = 0.155 * S;
    const shoulderH = 0.115 * S;
    const crimpH = 0.088 * S;
    const crimpD = 0.030 * S;
    const tubeHalfW = 0.232 * S;
    const tubeBaseY = hasDisplayStand ? plinthH + 0.008 * S : 0;
    const shoulderBotY = tubeBaseY + capH - 0.008 * S;
    const bodyBotY = shoulderBotY + shoulderH - 0.012 * S;
    const bodyH = Math.max(0.45 * S, totalTubeH - capH - shoulderH - crimpH + 0.024 * S);
    const bodyTopY = bodyBotY + bodyH;
    const crimpCenterY = bodyTopY + crimpH * 0.5 - 0.012 * S;
    const tubeTopY = crimpCenterY + crimpH * 0.5;

    const L = strictLayout({
        S,
        plinthW: 0.64 * S,
        plinthH,
        plinthD: 0.52 * S,
        capH,
        rCap,
        rNeck,
        rShoulder,
        shoulderH,
        crimpH,
        crimpD,
        tubeHalfW,
        tubeBaseY,
        shoulderBotY,
        bodyBotY,
        bodyH,
        bodyTopY,
        crimpCenterY,
        tubeTopY,
        rOrbit: 0.34 * S
    });

    const matTube = makeMat('mat_tube_body', 'primary_surface', {
        color: pal.tube, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.22
    });
    const matCap = makeMat('mat_tube_cap', 'secondary_trim', {
        color: pal.cap, roughness: 0.44, metalness: 0.04
    });
    const matStripe = makeMat('mat_tube_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.38, metalness: 0.08
    });
    const matMetal = makeMat('mat_tube_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_tube_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGel = makeMat('mat_mint_gel', 'glass_clear', {
        color: pal.gel, roughness: 0.10, metalness: 0.08, hdrClearcoat: 0.85,
        emissive: pal.gel, emissiveIntensity: nightMode ? 0.45 : 0.08,
        dayEmissive: pal.gel, dayEmissiveIntensity: 0.08, nightEmissive: pal.gel, nightEmissiveIntensity: 0.45
    });
    const matGlow = makeMat('mat_fresh_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arctic_mint;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tube_body) matByName.mat_tube_body.color.set(p.tube);
        if (matByName.mat_tube_cap) matByName.mat_tube_cap.color.set(p.cap);
        if (matByName.mat_tube_stripe) matByName.mat_tube_stripe.color.set(p.stripe);
        if (matByName.mat_tube_metal) matByName.mat_tube_metal.color.set(p.metal);
        if (matByName.mat_tube_plinth) matByName.mat_tube_plinth.color.set(p.plinth);
        if (matByName.mat_mint_gel) {
            matByName.mat_mint_gel.color.set(p.gel);
            setDayEmissive(matByName.mat_mint_gel, p.gel, 0.08);
            setNightEmissive(matByName.mat_mint_gel, p.gel, 0.45);
        }
        if (matByName.mat_fresh_glow) {
            matByName.mat_fresh_glow.color.set(g);
            setDayEmissive(matByName.mat_fresh_glow, g, 0.28);
            setNightEmissive(matByName.mat_fresh_glow, g, 1.45);
        }
    });

    const segLathe = lodSeg(24, 16);

    // 1. Optional Retail Showcase Plinth
    if (hasDisplayStand) {
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.034 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0.012 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const trimRingGeo = makeLatheProfile([
            [0, 0],
            [L.rCap * 1.46, 0],
            [L.rCap * 1.48, 0.010 * S],
            [L.rCap * 1.38, 0.022 * S],
            [L.rCap * 1.12, 0.022 * S],
            [L.rCap * 1.06, 0.012 * S],
            [0, 0.012 * S]
        ], segLathe);
        const trimRing = markNamedPart(makeMesh('plinth_cradle_ring', trimRingGeo, matMetal));
        trimRing.position.set(0, L.plinthH - 0.006 * S, 0);
        animGroup.add(trimRing);

        const glowAccentGeo = new THREE.TorusGeometry(L.rCap * 1.45, 0.007 * S, 8, segLathe);
        const glowAccent = makeMesh('plinth_glow_accent', glowAccentGeo, matGlow, false);
        glowAccent.rotation.x = Math.PI * 0.5;
        glowAccent.position.set(0, L.plinthH + 0.006 * S, 0);
        animGroup.add(glowAccent);
        glowAccentGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.30 * S, 0.088 * S, 0.038 * S, 0.010 * S, 2, roleProfile.smoothness),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121822';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('FRESH+ PRO', 36, 74, w - 160);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 30px sans-serif';
            ctx2d.fillText('FLUORIDE 120mL', 36, 122, w - 160);
            ctx2d.fillStyle = pal.gel;
            ctx2d.beginPath();
            ctx2d.arc(w - 64, h * 0.5, 28, 0, Math.PI * 2);
            ctx2d.fill();
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.255 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 2. Cap Assembly (Flip-Top or Screw-Ribbed)
    if (capStyle === 'flip_top') {
        const capUpperGeo = makeLatheProfile([
            [0, L.capH * 0.28],
            [L.rCap * 0.99, L.capH * 0.28],
            [L.rCap, L.capH * 0.34],
            [L.rCap * 0.99, L.capH * 0.92],
            [L.rCap * 0.92, L.capH],
            [0, L.capH]
        ], segLathe);
        const capUpper = markNamedPart(makeMesh('cap_flip_housing', capUpperGeo, matCap));
        capUpper.position.set(0, L.tubeBaseY, 0);
        animGroup.add(capUpper);

        const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.tubeBaseY + L.capH * 0.28, -L.rCap], {
            role: 'lid_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-105, 0] }
        }));
        const lidGeo = makeLatheProfile([
            [0, 0],
            [L.rCap * 0.94, 0],
            [L.rCap * 1.0, 0.012 * S],
            [L.rCap * 1.0, L.capH * 0.26],
            [L.rCap * 0.96, L.capH * 0.28],
            [0, L.capH * 0.28]
        ], segLathe);
        const lidMesh = markNamedPart(makeMesh('cap_flip_lid', lidGeo, matCap));
        lidMesh.position.set(0, -L.capH * 0.28, L.rCap);
        lidPivot.add(lidMesh);

        const thumbNotch = makeMesh(
            'cap_thumb_notch',
            makeRoundedBox(0.088 * S, 0.044 * S, 0.022 * S, 0.008 * S, 2, 2.4),
            matStripe
        );
        thumbNotch.position.set(0, L.tubeBaseY + L.capH * 0.30, L.rCap - 0.004 * S);
        animGroup.add(thumbNotch);

        const hingeKnuckle = makeMesh(
            'cap_hinge_knuckle',
            makeRoundedBox(0.072 * S, 0.068 * S, 0.030 * S, 0.010 * S, 2, 2.4),
            matMetal
        );
        hingeKnuckle.position.set(0, L.tubeBaseY + L.capH * 0.28, -L.rCap + 0.002 * S);
        animGroup.add(hingeKnuckle);

        const seamRingGeo = new THREE.TorusGeometry(L.rCap * 1.002, 0.005 * S, 6, segLathe);
        const seamRing = makeMesh('cap_flip_seam_ring', seamRingGeo, matStripe);
        seamRing.rotation.x = Math.PI * 0.5;
        seamRing.position.set(0, L.tubeBaseY + L.capH * 0.28, 0);
        animGroup.add(seamRing);
        seamRingGeo.dispose();
    } else {
        const capScrewGeo = makeLatheProfile([
            [0, 0],
            [L.rCap * 0.88, 0],
            [L.rCap * 0.94, 0.014 * S],
            [L.rCap * 1.02, L.capH * 0.88],
            [L.rCap * 0.94, L.capH],
            [0, L.capH]
        ], segLathe);
        const capScrew = markNamedPart(makeMesh('cap_screw_body', capScrewGeo, matCap));
        capScrew.position.set(0, L.tubeBaseY, 0);
        animGroup.add(capScrew);

        const baseCollarGeo = makeLatheProfile([
            [0, 0],
            [L.rCap * 0.93, 0],
            [L.rCap * 0.96, 0.018 * S],
            [0, 0.018 * S]
        ], segLathe);
        const baseCollar = makeMesh('cap_base_collar', baseCollarGeo, matMetal);
        baseCollar.position.set(0, L.tubeBaseY + 0.004 * S, 0);
        animGroup.add(baseCollar);

        const ribGeo = makeRoundedBox(0.014 * S, L.capH * 0.78, 0.018 * S, 0.004 * S, 2, 2.2);
        const ribCount = 12;
        for (let i = 0; i < ribCount; i++) {
            const ang = (i / ribCount) * Math.PI * 2;
            const rib = makeMesh(`cap_grip_rib_${i}`, ribGeo, matCap);
            rib.position.set(
                Math.sin(ang) * (L.rCap * 0.96),
                L.tubeBaseY + L.capH * 0.50,
                Math.cos(ang) * (L.rCap * 0.96)
            );
            rib.rotation.y = ang;
            animGroup.add(rib);
        }
        ribGeo.dispose();
    }

    // 3. Neck Collar & Domed Shoulder
    const neckCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rNeck * 1.12, 0],
        [L.rNeck * 1.16, 0.014 * S],
        [L.rNeck * 1.12, 0.030 * S],
        [0, 0.030 * S]
    ], segLathe);
    const neckCollar = markNamedPart(makeMesh('tube_neck_collar', neckCollarGeo, matMetal));
    neckCollar.position.set(0, L.shoulderBotY - 0.008 * S, 0);
    animGroup.add(neckCollar);

    const shoulderGeo = makeLatheProfile([
        [0, 0],
        [L.rNeck * 1.06, 0],
        [L.rNeck * 1.18, L.shoulderH * 0.25],
        [L.rShoulder * 0.92, L.shoulderH * 0.62],
        [L.rShoulder, L.shoulderH * 0.92],
        [L.rShoulder * 0.98, L.shoulderH],
        [0, L.shoulderH]
    ], segLathe);
    const tubeShoulder = markNamedPart(makeMesh('tube_shoulder', shoulderGeo, matTube));
    tubeShoulder.position.set(0, L.shoulderBotY, 0);
    animGroup.add(tubeShoulder);

    const shoulderRingGeo = new THREE.TorusGeometry(L.rShoulder * 0.985, 0.008 * S, 8, segLathe);
    const shoulderRing = makeMesh('tube_shoulder_band', shoulderRingGeo, matStripe);
    shoulderRing.rotation.x = Math.PI * 0.5;
    shoulderRing.position.set(0, L.bodyBotY + 0.010 * S, 0);
    animGroup.add(shoulderRing);
    shoulderRingGeo.dispose();

    // 4. Iconic Lofted Squeeze-Tube Body (Round Shoulder -> Flat Crimp Tail)
    const tubePath = [
        [0, L.bodyBotY, 0],
        [0, L.bodyBotY + L.bodyH * 0.22, 0],
        [0, L.bodyBotY + L.bodyH * 0.48, 0],
        [0, L.bodyBotY + L.bodyH * 0.74, 0],
        [0, L.bodyBotY + L.bodyH * 0.92, 0],
        [0, L.bodyTopY, 0]
    ];
    const tubeStations = [
        { t: 0.00, profile: 'circle', scaleX: L.rShoulder * 0.99, scaleY: L.rShoulder * 0.99 },
        { t: 0.20, profile: 'circle', scaleX: L.rShoulder * 1.14, scaleY: L.rShoulder * 0.93 },
        { t: 0.46, profile: 'circle', scaleX: L.tubeHalfW * 0.88, scaleY: L.rShoulder * 0.72 },
        { t: 0.72, profile: 'circle', scaleX: L.tubeHalfW * 0.97, scaleY: L.rShoulder * 0.42 },
        { t: 0.90, profile: 'circle', scaleX: L.tubeHalfW * 1.01, scaleY: 0.032 * S },
        { t: 1.00, profile: 'circle', scaleX: L.tubeHalfW * 1.02, scaleY: L.crimpD * 0.52 }
    ];
    const tubeGeo = makeLoftSurface(tubePath, tubeStations, {
        tubularSeg: lodSeg(20, 14),
        radialSeg: segLathe,
        normalHint: [1, 0, 0],
        binormalHint: [0, 0, 1],
        smoothCapNormals: true
    });
    const tubeBody = markNamedPart(makeMesh('tube_body', tubeGeo, matTube));
    animGroup.add(tubeBody);

    // 5. Heat-Sealed Crimped Tail Fin (Front, Back & Top-Down Detail)
    const crimpBand = markNamedPart(makeMesh(
        'tube_crimp_band',
        makeRoundedBox(L.tubeHalfW * 2.08, L.crimpH, L.crimpD, 0.008 * S, 2, 2.3),
        matTube
    ));
    crimpBand.position.set(0, L.crimpCenterY, 0);
    animGroup.add(crimpBand);

    const topSeam = makeMesh(
        'crimp_top_seam',
        makeRoundedBox(L.tubeHalfW * 2.04, 0.014 * S, L.crimpD * 0.76, 0.004 * S, 2, 2.2),
        matMetal
    );
    topSeam.position.set(0, L.tubeTopY - 0.002 * S, 0);
    animGroup.add(topSeam);

    const ridgeGeo = makeRoundedBox(0.014 * S, L.crimpH * 0.68, 0.012 * S, 0.003 * S, 2, 2.2);
    const ridgeCount = 5;
    for (let i = 0; i < ridgeCount; i++) {
        const u = (i / (ridgeCount - 1)) * 2 - 1;
        const rx = u * (L.tubeHalfW * 0.76);
        const ridgeF = makeMesh(`crimp_ridge_f_${i}`, ridgeGeo, matCap);
        ridgeF.position.set(rx, L.crimpCenterY + 0.004 * S, L.crimpD * 0.5 + 0.002 * S);
        const ridgeB = makeMesh(`crimp_ridge_b_${i}`, ridgeGeo, matCap);
        ridgeB.position.set(rx, L.crimpCenterY + 0.004 * S, -(L.crimpD * 0.5 + 0.002 * S));
        animGroup.add(ridgeF, ridgeB);
    }
    ridgeGeo.dispose();

    const eyeMark = makeMesh(
        'crimp_eyemark_back',
        makeRoundedBox(0.044 * S, 0.026 * S, 0.010 * S, 0.003 * S, 2, 2.2),
        matStripe
    );
    eyeMark.position.set(0, L.crimpCenterY - L.crimpH * 0.16, -(L.crimpD * 0.5 + 0.004 * S));
    animGroup.add(eyeMark);

    // 6. 512px Front Hero Label & Back Ingredients/Barcode Label
    const matFrontLabel = makeCanvasDecal('mat_tube_front_label', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        // Sweeping mint wave banner
        ctx2d.fillStyle = pal.stripe;
        ctx2d.beginPath();
        ctx2d.moveTo(24, h * 0.14);
        ctx2d.bezierCurveTo(w * 0.35, h * 0.04, w * 0.68, h * 0.24, w - 24, h * 0.12);
        ctx2d.lineTo(w - 24, h * 0.44);
        ctx2d.bezierCurveTo(w * 0.65, h * 0.52, w * 0.32, h * 0.34, 24, h * 0.46);
        ctx2d.closePath();
        ctx2d.fill();

        // Gel swirl highlight ribbon
        ctx2d.fillStyle = pal.gel;
        ctx2d.beginPath();
        ctx2d.moveTo(24, h * 0.42);
        ctx2d.bezierCurveTo(w * 0.36, h * 0.30, w * 0.66, h * 0.50, w - 24, h * 0.38);
        ctx2d.lineTo(w - 24, h * 0.49);
        ctx2d.bezierCurveTo(w * 0.66, h * 0.59, w * 0.36, h * 0.40, 24, h * 0.51);
        ctx2d.closePath();
        ctx2d.fill();

        // Brand title
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 76px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FRESH+', w * 0.5, h * 0.33, w - 72);

        // Subtitle & badge
        ctx2d.fillStyle = pal.brandText;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('TRIPLE MINT', w * 0.5, h * 0.64, w - 72);

        ctx2d.fillStyle = pal.subText;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('ENAMEL SHIELD · 24H', w * 0.5, h * 0.74, w - 72);

        // Bottom clinical stripe
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(64, h * 0.82, w - 128, 18);
        ctx2d.fillStyle = pal.gel;
        ctx2d.fillRect(64, h * 0.87, (w - 128) * 0.62, 12);
    }, { width: 512, height: 512, roughness: 0.28, metalness: 0.06, transparent: true });

    mountSurfaceDecal('tube_front_label', tubeBody, matFrontLabel, [L.tubeHalfW * 1.44, L.bodyH * 0.66], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', conformSegX: 10, conformSegY: 10, parent: animGroup
    });

    const matBackLabel = makeCanvasDecal('mat_tube_back_label', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.brandText;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('ACTIVE FLUORIDE 0.24%', 44, 72, w - 88);

        ctx2d.fillStyle = pal.subText;
        for (let r = 0; r < 6; r++) {
            const barW = r % 2 === 0 ? w - 88 : w - 140;
            ctx2d.fillRect(44, 102 + r * 30, barW, 12);
        }

        // Barcode block
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.fillRect(96, 316, w - 192, 132);
        ctx2d.fillStyle = '#181C24';
        for (let b = 0; b < 22; b++) {
            const bw = (b % 3 === 0) ? 9 : 4;
            ctx2d.fillRect(116 + b * 13, 330, bw, 94);
        }
        ctx2d.font = 'bold 20px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('8 801234 567890', w * 0.5, 442, w - 180);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.04, transparent: true });

    mountSurfaceDecal('tube_back_label', tubeBody, matBackLabel, [L.tubeHalfW * 1.34, L.bodyH * 0.60], {
        face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', conformSegX: 10, conformSegY: 10, parent: animGroup
    });

    // 7. Showcase Freshness Core & Optional Orbit Ring (Pure-Data idleMotion)
    const coreY = L.bodyBotY + L.bodyH * 0.54;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.tubeHalfW + 0.11 * S, coreY, 0.04 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.85 }
    }));
    const coreGem = makeMesh('freshness_core_crystal', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.058 * S, 0))), matGel, false);
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);

    const coreSpark = makeMesh('freshness_core_spark', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0))), matGlow, false);
    coreSpark.position.set(0, 0.082 * S, 0);
    coreSpark.userData.allowFloat = true;
    corePivot.add(coreSpark);

    if (hasDisplayStand) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bodyBotY + L.bodyH * 0.42, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.011 * S, 8, lodSeg(28, 18));
        const ringMesh = makeMesh('freshness_orbit_ring', ringGeo, matMetal, false);
        ringMesh.rotation.set(0.52, 0, -0.28);
        ringMesh.userData.allowFloat = true;
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const dropGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
        const dropA = makeMesh('freshness_orbit_drop_a', dropGeo, matGlow, false);
        dropA.position.set(L.rOrbit * 0.96, 0.09 * S, 0.08 * S);
        dropA.userData.allowFloat = true;
        const dropB = makeMesh('freshness_orbit_drop_b', dropGeo, matGel, false);
        dropB.position.set(-L.rOrbit * 0.96, -0.09 * S, -0.08 * S);
        dropB.userData.allowFloat = true;
        ringPivot.add(dropA, dropB);
        dropGeo.dispose();
    }

    // 8. Standard Socket & Analytical Collider
    addSocket('label_anchor', animGroup, [0, L.tubeTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_toothpaste_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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
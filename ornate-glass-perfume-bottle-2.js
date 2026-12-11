// Asset: ornate_glass_perfume_bottle | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)
// Couture faceted crystal flacon, gilded filigree frame, inner elixir, atomizer bulb & velvet plinth.

export const meta = {
    id: 'ornate_glass_perfume_bottle',
    name: 'Ornate Glass Perfume Bottle',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'luxury_product', 'dispense_mist'],
    sceneTags: ['perfume', 'bottle', 'glass', 'luxury', 'ecommerce', 'royal', 'ornate', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amber_elixir', options: ['amber_elixir', 'rose_quartz', 'midnight_sapphire'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillLevel: { type: 'number', group: 'proportion', default: 0.72, min: 0.45, max: 0.88, step: 0.05 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasAtomizerBulb: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amber Couture Flacon', values: { colorway: 'amber_elixir', accentColor: '', fillLevel: 0.72, hasPedestal: true, hasAtomizerBulb: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Travel Miniature Flacon', values: { colorway: 'rose_quartz', accentColor: '', fillLevel: 0.55, hasPedestal: false, hasAtomizerBulb: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Reserve Edition', values: { colorway: 'amber_elixir', accentColor: '#FFD166', fillLevel: 0.85, hasPedestal: true, hasAtomizerBulb: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Midnight Boutique Glow', values: { colorway: 'midnight_sapphire', accentColor: '#00E5FF', fillLevel: 0.75, hasPedestal: true, hasAtomizerBulb: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rose Couture No-Bulb', values: { colorway: 'rose_quartz', accentColor: '#FF6B9D', fillLevel: 0.65, hasPedestal: true, hasAtomizerBulb: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['luxury_jewelry_display_case', 'artisan_scented_candle_jar', 'gilded_vanity_hand_mirror', 'velvet_watch_display_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeBonePivot, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amber_elixir', 'rose_quartz', 'midnight_sapphire'], 'amber_elixir');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillLevel = clamp(options.fillLevel, 0.45, 0.88, 0.72);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasAtomizerBulb = options.hasAtomizerBulb !== undefined ? Boolean(options.hasAtomizerBulb) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, fillLevel, hasPedestal, hasAtomizerBulb, nightMode, scale: S });

    const PALETTES = {
        amber_elixir: {
            glass: '#EBF6FF',
            liquid: '#C97A1E',
            metal: '#D4A24C',
            plinth: '#232026',
            velvet: '#6A1E2E',
            cord: '#B8893D',
            glow: '#FF9E2C',
            labelBg: '#1D1815',
            labelTitle: 'AMBRE ROYAL'
        },
        rose_quartz: {
            glass: '#FFF0F5',
            liquid: '#D46284',
            metal: '#E0A88A',
            plinth: '#2A252C',
            velvet: '#7E2B4A',
            cord: '#C88D9C',
            glow: '#FF6B9D',
            labelBg: '#23171D',
            labelTitle: 'ROSE VELOURS'
        },
        midnight_sapphire: {
            glass: '#DCEEFF',
            liquid: '#2458B8',
            metal: '#C4CCD6',
            plinth: '#1A1F29',
            velvet: '#1E2C52',
            cord: '#7084A6',
            glow: '#00E5FF',
            labelBg: '#101724',
            labelTitle: 'NUIT BLEUE'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.amber_elixir;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasPedestal ? 0.17 * S : 0;
    const bottleBaseY = hasPedestal ? plinthH + 0.012 * S : 0;
    const footH = 0.075 * S;
    const bodyW = 0.56 * S;
    const bodyH = 0.58 * S;
    const bodyD = 0.28 * S;
    const bodyBotY = bottleBaseY + footH - 0.012 * S;
    const bodyMidY = bodyBotY + bodyH * 0.5;
    const bodyTopY = bodyBotY + bodyH;
    const neckH = 0.13 * S;
    const collarY = bodyTopY + neckH * 0.58;
    const stopperBaseY = bodyTopY + neckH - 0.010 * S;
    const stopperH = 0.24 * S;

    const L = strictLayout({
        S,
        hasPedestal,
        hasAtomizerBulb,
        plinthW: 0.80 * S,
        plinthH,
        plinthD: 0.56 * S,
        bottleBaseY,
        footH,
        bodyW,
        bodyH,
        bodyD,
        bodyBotY,
        bodyMidY,
        bodyTopY,
        neckH,
        rNeck: 0.068 * S,
        rCollar: 0.098 * S,
        collarY,
        stopperBaseY,
        stopperH,
        stopperTopY: stopperBaseY + stopperH,
        labelW: 0.24 * S,
        labelH: 0.28 * S,
        bulbX: bodyW * 0.5 + 0.21 * S,
        bulbY: bodyBotY + bodyH * 0.62,
        bulbZ: -0.02 * S,
        rBulb: 0.088 * S,
        rFoot: 0.042 * S,
        rStud: 0.016 * S
    });

    const matGlass = makeMat('mat_perfume_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide,
        hdrClearcoat: 1.0, hdrClearcoatRoughness: 0.04,
        transparentLayer: 'outer', renderOrder: 4
    });
    const matCrystalCap = makeMat('mat_perfume_crystal_cap', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.18,
        transparent: true, opacity: 0.58, depthWrite: false, side: THREE.FrontSide,
        hdrClearcoat: 1.0, hdrClearcoatRoughness: 0.04,
        transparentLayer: 'outer', renderOrder: 5
    });
    const matLiquid = makeMat('mat_perfume_liquid', 'primary_surface', {
        color: pal.liquid, roughness: 0.12, metalness: 0.10, hdrClearcoat: 0.85,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.42 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });
    const matGold = makeMat('mat_perfume_gold', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matPlinth = makeMat('mat_perfume_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.44, metalness: 0.04, microKind: 'stone'
    });
    const matVelvet = makeMat('mat_perfume_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matCord = makeMat('mat_perfume_cord', 'secondary_trim', {
        color: pal.cord, roughness: 0.78, metalness: 0.02, microKind: 'cloth'
    });
    const matGem = makeMat('mat_perfume_gem', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matLabel = makeCanvasDecal('mat_perfume_label_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.labelBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(42, 42, w - 84, h - 84);
        ctx2d.fillStyle = pal.metal;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.22, 26, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.54, h * 0.22);
        ctx2d.lineTo(w * 0.5, h * 0.28);
        ctx2d.lineTo(w * 0.46, h * 0.22);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.textAlign = 'center';
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 46px Georgia, serif';
        ctx2d.fillText('MAISON', w * 0.5, h * 0.46, w - 110);
        ctx2d.fillStyle = pal.metal;
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.fillText(pal.labelTitle, w * 0.5, h * 0.60, w - 110);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.28, h * 0.67, w * 0.44, 4);
        ctx2d.fillStyle = '#D8CFC2';
        ctx2d.font = '24px Georgia, serif';
        ctx2d.fillText('EAU DE PARFUM', w * 0.5, h * 0.78, w - 110);
        ctx2d.fillStyle = pal.metal;
        ctx2d.font = 'bold 22px Georgia, serif';
        ctx2d.fillText('N° 09 · 100 ML', w * 0.5, h * 0.87, w - 110);
    }, {
        width: 512, height: 512, roughness: 0.48, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.04,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_perfume_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141218';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.textAlign = 'center';
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 40px Georgia, serif';
        ctx2d.fillText(pal.labelTitle, w * 0.5, h * 0.50, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.24, h * 0.64, w * 0.52, 5);
        ctx2d.fillStyle = pal.metal;
        ctx2d.font = 'bold 24px Georgia, serif';
        ctx2d.fillText('HAUTE PARFUMERIE', w * 0.5, h * 0.86, w - 64);
    }, {
        width: 512, height: 160, roughness: 0.36, metalness: 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amber_elixir;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_perfume_glass) matByName.mat_perfume_glass.color.set(p.glass);
        if (matByName.mat_perfume_crystal_cap) matByName.mat_perfume_crystal_cap.color.set(p.glass);
        if (matByName.mat_perfume_liquid) {
            matByName.mat_perfume_liquid.color.set(p.liquid);
            setDayEmissive(matByName.mat_perfume_liquid, g, 0.08);
            setNightEmissive(matByName.mat_perfume_liquid, g, 0.42);
        }
        if (matByName.mat_perfume_gold) matByName.mat_perfume_gold.color.set(p.metal);
        if (matByName.mat_perfume_plinth) matByName.mat_perfume_plinth.color.set(p.plinth);
        if (matByName.mat_perfume_velvet) matByName.mat_perfume_velvet.color.set(p.velvet);
        if (matByName.mat_perfume_cord) matByName.mat_perfume_cord.color.set(p.cord);
        if (matByName.mat_perfume_gem) {
            matByName.mat_perfume_gem.color.set(g);
            setDayEmissive(matByName.mat_perfume_gem, g, 0.28);
            setNightEmissive(matByName.mat_perfume_gem, g, 1.45);
        }
    });

    const makeOctagonPts = (halfW, halfH, chamferX, chamferY) => [
        [-halfW + chamferX, -halfH],
        [halfW - chamferX, -halfH],
        [halfW, -halfH + chamferY],
        [halfW, halfH - chamferY],
        [halfW - chamferX, halfH],
        [-halfW + chamferX, halfH],
        [-halfW, halfH - chamferY],
        [-halfW, -halfH + chamferY]
    ];

    // 1. Optional Luxury Display Pedestal
    if (L.hasPedestal) {
        const lowerH = L.plinthH * 0.62;
        const upperH = L.plinthH * 0.38;
        const plinthLower = markNamedPart(makeMesh(
            'perfume_plinth_lower',
            makeRoundedBox(L.plinthW, lowerH, L.plinthD, 0.024 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinthLower.position.set(0, 0.022 * S + lowerH * 0.5, 0);
        animGroup.add(plinthLower);

        const plinthUpper = makeMesh(
            'perfume_plinth_upper',
            makeRoundedBox(L.plinthW * 0.88, upperH, L.plinthD * 0.86, 0.020 * S, 3, roleProfile.smoothness),
            matPlinth
        );
        plinthUpper.position.set(0, 0.022 * S + lowerH + upperH * 0.5 - 0.008 * S, 0);
        animGroup.add(plinthUpper);

        const plinthTrim = makeMesh(
            'perfume_plinth_brass_trim',
            makeRoundedBox(L.plinthW * 0.91, 0.016 * S, L.plinthD * 0.89, 0.006 * S, 2, 2.5),
            matGold
        );
        plinthTrim.position.set(0, 0.022 * S + lowerH - 0.004 * S, 0);
        animGroup.add(plinthTrim);

        const velvetPad = markNamedPart(makeMesh(
            'perfume_velvet_pad',
            makeRoundedBox(L.plinthW * 0.78, 0.026 * S, L.plinthD * 0.74, 0.012 * S, 2, 2.4),
            matVelvet
        ));
        velvetPad.position.set(0, L.plinthH + 0.014 * S, 0);
        animGroup.add(velvetPad);

        const footGeo = makeLatheProfile([
            [0, 0], [L.rFoot * 0.55, 0], [L.rFoot, 0.012 * S],
            [L.rFoot * 0.82, 0.026 * S], [L.rFoot * 0.60, 0.036 * S], [0, 0.036 * S]
        ], 12);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`perfume_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matGold);
                foot.position.set(sx * (L.plinthW * 0.40), 0, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'perfume_plaque_bezel',
            makeRoundedBox(0.35 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.6),
            matGold
        ));
        mountOnBounds(plaqueHousing, plinthLower, '+z', 0.010 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('perfume_plaque_face', plaqueHousing, matPlaque, [0.30 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 2. Weighted Crystal Foot & Brass Base Collar
    const baseFootGeo = makeBeveledExtrude(
        makeOctagonPts(L.bodyW * 0.44, L.bodyD * 0.46, 0.075 * S, 0.055 * S),
        L.footH, 0.014 * S, { axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2 }
    );
    const baseFoot = markNamedPart(makeMesh('perfume_crystal_base', baseFootGeo, matCrystalCap));
    baseFoot.position.set(0, L.bottleBaseY + L.footH * 0.5, 0);
    animGroup.add(baseFoot);

    const baseCollarGeo = makeBeveledExtrude(
        makeOctagonPts(L.bodyW * 0.47, L.bodyD * 0.49, 0.082 * S, 0.058 * S),
        0.024 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2 }
    );
    const baseCollar = makeMesh('perfume_base_brass_collar', baseCollarGeo, matGold);
    baseCollar.position.set(0, L.bodyBotY + 0.010 * S, 0);
    animGroup.add(baseCollar);

    // 3. Primary Faceted Glass Flacon Body
    const flaconOuterPts = makeOctagonPts(L.bodyW * 0.5, L.bodyH * 0.5, 0.11 * S, 0.11 * S);
    const flaconGeo = makeBeveledExtrude(flaconOuterPts, L.bodyD, 0.048 * S, {
        axis: 'z', cornerRadius: 0.026 * S, bevelSegments: 3, smoothBevel: true
    });
    const flaconMesh = markNamedPart(makeMesh('perfume_flacon_glass', flaconGeo, matGlass));
    flaconMesh.position.set(0, L.bodyMidY, 0);
    animGroup.add(flaconMesh);

    // 4. Inner Perfume Elixir Liquid & Dip Tube
    const liquidMaxH = L.bodyH * 0.78;
    const liquidH = liquidMaxH * fillLevel;
    const liquidW = L.bodyW * 0.80;
    const liquidD = L.bodyD * 0.74;
    const liquidBotY = L.bodyBotY + L.bodyH * 0.10;
    const liquidPts = makeOctagonPts(liquidW * 0.5, liquidH * 0.5, 0.068 * S, Math.min(0.068 * S, liquidH * 0.24));
    const liquidGeo = makeBeveledExtrude(liquidPts, liquidD, 0.024 * S, {
        axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
    });
    const liquidMesh = markNamedPart(makeMesh('perfume_elixir_liquid', liquidGeo, matLiquid));
    liquidMesh.position.set(0, liquidBotY + liquidH * 0.5, 0);
    animGroup.add(liquidMesh);

    const meniscusRing = makeMesh(
        'perfume_liquid_meniscus',
        makeRoundedBox(liquidW * 0.84, 0.012 * S, liquidD * 0.82, 0.005 * S, 2, 2.4),
        matGem, false
    );
    meniscusRing.position.set(0, liquidBotY + liquidH - 0.004 * S, 0);
    animGroup.add(meniscusRing);

    const dipTubePts = [
        [0, L.bodyTopY + 0.02 * S, 0],
        [0.010 * S, L.bodyMidY + 0.06 * S, 0.005 * S],
        [-0.035 * S, L.bodyMidY - 0.10 * S, 0.008 * S],
        [-0.095 * S, liquidBotY + 0.028 * S, 0.012 * S]
    ];
    const dipTube = makeMesh(
        'perfume_dip_tube',
        makeTaperedTube(dipTubePts, [0.008 * S, 0.007 * S, 0.007 * S, 0.009 * S], 14, 8),
        matGold, false
    );
    animGroup.add(dipTube);

    // 5. Secondary Ornate Filigree Side Straps, Shoulder Crown & Corner Clasps
    const claspGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    for (const sx of [-1, 1]) {
        const strapPts = [
            [sx * (L.bodyW * 0.42), L.bodyBotY + 0.015 * S, 0],
            [sx * (L.bodyW * 0.515), L.bodyBotY + L.bodyH * 0.24, 0],
            [sx * (L.bodyW * 0.520), L.bodyBotY + L.bodyH * 0.74, 0],
            [sx * (L.bodyW * 0.38), L.bodyTopY - 0.008 * S, 0],
            [sx * (L.rNeck * 1.15), L.bodyTopY + 0.020 * S, 0]
        ];
        const sideStrap = makeMesh(
            `perfume_filigree_strap_${sx > 0 ? 'l' : 'r'}`,
            makeTaperedTube(strapPts, [0.016 * S, 0.020 * S, 0.020 * S, 0.018 * S, 0.014 * S], 16, 8, {
                profile: 'd_trim', normalHint: [sx, 0, 0]
            }),
            matGold
        );
        animGroup.add(sideStrap);

        for (const sy of [-1, 1]) {
            const clasp = makeMesh(`perfume_corner_clasp_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, claspGeo, matGold);
            clasp.position.set(sx * (L.bodyW * 0.46), L.bodyMidY + sy * (L.bodyH * 0.36), 0);
            clasp.scale.set(0.85, 1.15, 1.35);
            animGroup.add(clasp);

            const gemDot = makeMesh(`perfume_corner_gem_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, claspGeo, matGem, false);
            gemDot.position.set(sx * (L.bodyW * 0.46), L.bodyMidY + sy * (L.bodyH * 0.36), L.bodyD * 0.32);
            gemDot.scale.set(0.45, 0.45, 0.45);
            animGroup.add(gemDot);
        }
    }
    claspGeo.dispose();

    // 6. Front Ornate Label Cartouche & Rear Sculpted Crest (4-View Polish)
    const frontCartouche = markNamedPart(makeMesh(
        'perfume_front_cartouche',
        makeRecessedPanel(L.labelW + 0.056 * S, L.labelH + 0.056 * S, 0.032 * S, 0.022 * S, 0.014 * S, 0.007 * S),
        matGold
    ));
    frontCartouche.position.set(0, L.bodyMidY - 0.010 * S, L.bodyD * 0.5 + 0.012 * S);
    animGroup.add(frontCartouche);
    mountSurfaceDecal('perfume_front_label', frontCartouche, matLabel, [L.labelW, L.labelH], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearMedallion = markNamedPart(makeMesh(
        'perfume_rear_medallion',
        makeRecessedPanel(L.labelW * 0.88, L.labelH * 0.84, 0.030 * S, 0.022 * S, 0.014 * S, 0.007 * S),
        matGold
    ));
    rearMedallion.rotation.y = Math.PI;
    rearMedallion.position.set(0, L.bodyMidY - 0.010 * S, -L.bodyD * 0.5 - 0.012 * S);
    animGroup.add(rearMedallion);

    const rearCenterGem = makeMesh(
        'perfume_rear_crest_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0))),
        matGem, false
    );
    rearCenterGem.scale.set(0.85, 1.25, 0.45);
    rearCenterGem.position.set(0, L.bodyMidY - 0.010 * S, -L.bodyD * 0.5 - 0.020 * S);
    animGroup.add(rearCenterGem);

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const fStud = makeMesh(`perfume_front_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matGold);
            fStud.position.set(sx * (L.labelW * 0.5 + 0.012 * S), L.bodyMidY - 0.010 * S + sy * (L.labelH * 0.5 + 0.012 * S), L.bodyD * 0.5 + 0.026 * S);
            const rStudMesh = makeMesh(`perfume_rear_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matGold);
            rStudMesh.position.set(sx * (L.labelW * 0.36), L.bodyMidY - 0.010 * S + sy * (L.labelH * 0.34), -L.bodyD * 0.5 - 0.024 * S);
            animGroup.add(fStud, rStudMesh);
        }
    }

    // 7. Glass Neck, Gilded Fluted Collar & Spray Nozzle
    const neckGeo = makeLatheProfile([
        [0, 0], [L.rNeck * 1.45, 0], [L.rNeck * 1.12, L.neckH * 0.25],
        [L.rNeck, L.neckH * 0.72], [L.rNeck * 1.15, L.neckH], [0, L.neckH]
    ], 16);
    const neckMesh = markNamedPart(makeMesh('perfume_glass_neck', neckGeo, matCrystalCap));
    neckMesh.position.set(0, L.bodyTopY - 0.010 * S, 0);
    animGroup.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rCollar * 1.16, 0], [L.rCollar * 1.24, 0.014 * S],
        [L.rCollar * 0.94, 0.028 * S], [L.rCollar * 1.10, 0.056 * S],
        [L.rCollar * 0.96, 0.084 * S], [L.rCollar * 1.18, 0.098 * S],
        [L.rCollar * 1.04, 0.112 * S], [0, 0.112 * S]
    ], 18);
    const collarMesh = markNamedPart(makeMesh('perfume_gilded_collar', collarGeo, matGold));
    collarMesh.position.set(0, L.bodyTopY + 0.008 * S, 0);
    animGroup.add(collarMesh);

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const cStud = makeMesh(`perfume_collar_jewel_${i}`, studGeo, matGem, false);
        cStud.position.set(Math.sin(ang) * (L.rCollar * 1.08), L.collarY, Math.cos(ang) * (L.rCollar * 1.08));
        animGroup.add(cStud);
    }
    studGeo.dispose();

    const nozzleGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.026 * S, 0.032 * S],
        [0.018 * S, 0.058 * S], [0.024 * S, 0.072 * S], [0, 0.072 * S]
    ], 12);
    const nozzleMesh = markNamedPart(makeMesh('perfume_spray_nozzle', nozzleGeo, matGold));
    nozzleMesh.rotation.z = Math.PI * 0.5;
    nozzleMesh.position.set(-L.rCollar * 0.92, L.collarY, 0);
    animGroup.add(nozzleMesh);

    // 8. Faceted Crystal Stopper Crown (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.stopperBaseY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.7 }
    }));

    const stopperBaseGeo = makeLatheProfile([
        [0, 0], [L.rCollar * 0.78, 0], [L.rCollar * 0.92, 0.022 * S],
        [L.rCollar * 0.62, 0.048 * S], [0, 0.048 * S]
    ], 16);
    corePivot.add(makeMesh('perfume_stopper_bezel', stopperBaseGeo, matGold));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.115 * S, 0)));
    const crystalStopper = markNamedPart(makeMesh('perfume_stopper_crystal', crystalGeo, matCrystalCap));
    crystalStopper.scale.set(1.05, 1.08, 0.72);
    crystalStopper.position.set(0, 0.132 * S, 0);
    corePivot.add(crystalStopper);

    const heartGem = makeMesh('perfume_stopper_heart_gem', crystalGeo, matGem, false);
    heartGem.scale.set(0.46, 0.52, 0.34);
    heartGem.position.set(0, 0.132 * S, 0);
    corePivot.add(heartGem);
    crystalGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.016 * S, 0.024 * S],
        [0.022 * S, 0.042 * S], [0.008 * S, 0.062 * S], [0, 0.066 * S]
    ], 12);
    const finialTip = makeMesh('perfume_stopper_finial', finialGeo, matGold);
    finialTip.position.set(0, 0.228 * S, 0);
    corePivot.add(finialTip);

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `perfume_stopper_prong_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.058 * S, 0.032 * S, 0],
            [sx * 0.105 * S, 0.132 * S, 0],
            [0.010 * S, 0.007 * S], matGold, { embed: 0.010 * S, parent: corePivot }
        );
    }

    // 9. Optional Vintage Atomizer Bulb & Skinned Silk Tassel
    if (L.hasAtomizerBulb) {
        const spigotGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.024 * S, 0.038 * S],
            [0.018 * S, 0.056 * S], [0, 0.056 * S]
        ], 10);
        const spigot = makeMesh('perfume_atomizer_spigot', spigotGeo, matGold);
        spigot.rotation.z = -Math.PI * 0.5;
        spigot.position.set(L.rCollar * 0.90, L.collarY, 0);
        animGroup.add(spigot);

        const hosePts = [
            [L.rCollar + 0.040 * S, L.collarY, 0],
            [L.rCollar + 0.13 * S, L.collarY - 0.015 * S, -0.010 * S],
            [L.bulbX, L.collarY - 0.08 * S, L.bulbZ],
            [L.bulbX, L.bulbY + L.rBulb * 0.95, L.bulbZ]
        ];
        const hoseMesh = markNamedPart(makeMesh(
            'perfume_atomizer_hose',
            makeTaperedTube(hosePts, [0.014 * S, 0.013 * S, 0.013 * S, 0.015 * S], 18, 10),
            matCord
        ));
        animGroup.add(hoseMesh);

        const bulbFerruleGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.030 * S, 0.016 * S],
            [0.022 * S, 0.036 * S], [0, 0.036 * S]
        ], 12);
        const bulbFerrule = makeMesh('perfume_bulb_ferrule', bulbFerruleGeo, matGold);
        bulbFerrule.position.set(L.bulbX, L.bulbY + L.rBulb * 0.82, L.bulbZ);
        animGroup.add(bulbFerrule);

        const bulbGeo = makeLatheProfile([
            [0, -L.rBulb * 1.05],
            [L.rBulb * 0.42, -L.rBulb * 0.95],
            [L.rBulb * 0.96, -L.rBulb * 0.42],
            [L.rBulb * 1.02, 0.0],
            [L.rBulb * 0.80, L.rBulb * 0.56],
            [L.rBulb * 0.34, L.rBulb * 0.92],
            [0, L.rBulb * 0.96]
        ], 18);
        const bulbMesh = markNamedPart(makeMesh('perfume_atomizer_bulb', bulbGeo, matVelvet));
        bulbMesh.position.set(L.bulbX, L.bulbY, L.bulbZ);
        animGroup.add(bulbMesh);

        const bulbBotCap = makeMesh('perfume_tassel_cap', bulbFerruleGeo, matGold);
        bulbBotCap.rotation.x = Math.PI;
        bulbBotCap.position.set(L.bulbX, L.bulbY - L.rBulb * 0.96, L.bulbZ);
        animGroup.add(bulbBotCap);
        bulbFerruleGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot(
            'tassel_pivot', animGroup,
            [L.bulbX, L.bulbY - L.rBulb * 1.08, L.bulbZ],
            { role: 'cloth_chain', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-28, 28], z: [-28, 28] } }
        ));
        makeSkinnedTube(
            'perfume_silk_tassel',
            [[0, 0, 0], [0, -0.055 * S, 0.004 * S], [0, -0.115 * S, 0.008 * S], [0, -0.165 * S, 0.010 * S]],
            [0.015 * S, 0.024 * S, 0.032 * S, 0.036 * S],
            matCord,
            { boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, tubularSeg: 12, radialSeg: 10 }
        );
    }

    // 10. Sockets & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.stopperTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('vfx_nozzle', animGroup, [-L.rCollar - 0.078 * S, L.collarY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['vfx_muzzle'] });
    addAutoCollider(animGroup, { name: 'col_perfume_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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
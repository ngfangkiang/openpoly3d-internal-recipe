// Asset: atomizer_perfume_bottle | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial Luxury Atomizer Perfume Bottle Showcase (Glass Flacon + Brass Valve + Woven Squeeze Bulb + Skinned Tassel)
// Archetype: web3d_showcase | RigClass: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'atomizer_perfume_bottle',
    name: 'Atomizer Perfume Bottle',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'luxury_fragrance', 'squeezable_atomizer'],
    sceneTags: ['ecommerce', 'product', 'perfume', 'atomizer', 'fragrance', 'luxury', 'cosmetics', 'glass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rose_gold', options: ['rose_gold', 'royal_amber', 'midnight_iris'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bottleAspect: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.03 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasSilkTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.03 }
    },
    presets: {
        default_hero: {
            label: 'Rose Gold Atelier',
            values: { colorway: 'rose_gold', accentColor: '', bottleAspect: 1.0, hasPedestal: true, hasSilkTassel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Travel Flacon',
            values: { colorway: 'midnight_iris', accentColor: '', bottleAspect: 0.88, hasPedestal: false, hasSilkTassel: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Royal Reserve',
            values: { colorway: 'royal_amber', accentColor: '', bottleAspect: 1.15, hasPedestal: true, hasSilkTassel: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Midnight Boutique Glow',
            values: { colorway: 'midnight_iris', accentColor: '#FF6B9D', bottleAspect: 1.03, hasPedestal: true, hasSilkTassel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tall Apothecary Reserve',
            values: { colorway: 'royal_amber', accentColor: '#FF9E2C', bottleAspect: 0.91, hasPedestal: false, hasSilkTassel: true, nightMode: false, scale: 1.03 }
        }
    },
    relatedAssets: ['luxury_cosmetic_compact', 'artisan_scented_candle', 'velvet_jewelry_display_bust', 'designer_skincare_serum_dropper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, mountOnBounds, registerJoint,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rose_gold', 'royal_amber', 'midnight_iris'], 'rose_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bottleAspect = clamp(options.bottleAspect, 0.85, 1.18, 1.0);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasSilkTassel = options.hasSilkTassel !== undefined ? Boolean(options.hasSilkTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, bottleAspect, hasPedestal, hasSilkTassel, nightMode, scale: S });

    const PALETTES = {
        rose_gold: {
            liquid: '#E8959E',
            glass: '#F7E7EC',
            metal: '#D8A28B',
            darkMetal: '#3E3335',
            fabric: '#9E3E52',
            velvet: '#3A232B',
            plinth: '#262328',
            labelBg: '#FFF7F0',
            labelInk: '#3B2329',
            glow: '#FF9EBB',
            title: 'FLEUR D\'OR'
        },
        royal_amber: {
            liquid: '#D9862B',
            glass: '#F4ECE0',
            metal: '#D4A24C',
            darkMetal: '#3A3228',
            fabric: '#7C2632',
            velvet: '#2A1D1B',
            plinth: '#24201E',
            labelBg: '#FFF6E5',
            labelInk: '#2F2118',
            glow: '#FFAE42',
            title: 'AMBRE ROYAL'
        },
        midnight_iris: {
            liquid: '#6E5CC4',
            glass: '#E4ECFA',
            metal: '#B8C4D0',
            darkMetal: '#2D3440',
            fabric: '#363C6B',
            velvet: '#1E2238',
            plinth: '#1D222C',
            labelBg: '#F0F4FA',
            labelInk: '#1D2234',
            glow: '#7CE4FF',
            title: 'NUIT D\'IRIS'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rose_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasPedestal ? 0.14 * S : 0;
    const plinthFootLift = hasPedestal ? 0.022 * S : 0;
    const plinthTopY = plinthFootLift + plinthH;
    const velvetH = hasPedestal ? 0.026 * S : 0;
    const bottleBaseY = hasPedestal ? (plinthTopY + velvetH - 0.006 * S) : 0;
    const bottleH = (0.68 * S) / Math.sqrt(bottleAspect);
    const rBottleBase = 0.21 * S * bottleAspect;
    const rBottleBelly = 0.255 * S * bottleAspect;
    const rBottleNeck = 0.072 * S;
    const bottleTopY = bottleBaseY + bottleH;
    const ferruleH = 0.11 * S;
    const ferruleTopY = bottleTopY + ferruleH - 0.012 * S;
    const turretH = 0.14 * S;
    const turretTopY = ferruleTopY + turretH - 0.010 * S;
    const nozzleY = ferruleTopY + turretH * 0.56;
    const nozzleLen = 0.14 * S;
    const bulbX = -(rBottleBelly + 0.18 * S);
    const bulbZ = -0.015 * S;
    const bulbTopY = bottleBaseY + bottleH * 0.66;
    const bulbH = 0.23 * S;
    const bulbBotY = bulbTopY - bulbH;

    const L = strictLayout({
        S,
        bottleAspect,
        plinthW: 0.84 * S * Math.max(1.0, bottleAspect * 0.96),
        plinthH,
        plinthD: 0.62 * S,
        plinthFootLift,
        plinthTopY,
        velvetH,
        bottleBaseY,
        bottleH,
        bottleTopY,
        rBottleBase,
        rBottleBelly,
        rBottleNeck,
        ferruleH,
        ferruleTopY,
        turretH,
        turretTopY,
        nozzleY,
        nozzleBaseZ: 0.052 * S,
        nozzleLen,
        nozzleTipZ: 0.052 * S + nozzleLen,
        bulbX,
        bulbZ,
        bulbTopY,
        bulbH,
        bulbBotY,
        rBulb: 0.102 * S
    });

    const matGlass = makeMat('mat_perfume_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.09, metalness: 0.12,
        transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false,
        transparentLayer: 'outer', hdrClearcoat: 0.90, hdrClearcoatRoughness: 0.06
    });
    const matLiquid = makeMat('mat_perfume_liquid', 'primary_surface', {
        color: pal.liquid, roughness: 0.14, metalness: 0.08,
        hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.10,
        dayEmissive: pal.liquid, dayEmissiveIntensity: 0.04,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.28, nightUseAccent: true
    });
    const matBrass = makeMat('mat_perfume_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        microKind: 'metal', normalScale: 0.18
    });
    const matKnurled = makeMat('mat_perfume_knurled', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'knurled_grip', normalScale: 0.55
    });
    const matDarkMetal = makeMat('mat_perfume_dark_metal', 'secondary_trim', {
        color: pal.darkMetal, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78
    });
    const matFabric = makeMat('mat_perfume_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.80, metalness: 0.02,
        microKind: 'woven_basket', normalScale: 0.65
    });
    const matVelvet = makeMat('mat_perfume_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.01,
        microKind: 'cloth_fold', normalScale: 0.45
    });
    const matPlinth = makeMat('mat_perfume_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.86, metalness: 0.03,
        microKind: 'stone', normalScale: 0.35
    });
    const matDipTube = makeMat('mat_perfume_diptube', 'glass_clear', {
        color: '#EEF4FA', roughness: 0.20, metalness: 0.06,
        transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false,
        transparentLayer: 'inner'
    });
    const matGlow = makeMat('mat_perfume_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rose_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_perfume_glass) matByName.mat_perfume_glass.color.set(p.glass);
        if (matByName.mat_perfume_liquid) {
            matByName.mat_perfume_liquid.color.set(p.liquid);
            setDayEmissive(matByName.mat_perfume_liquid, p.liquid, 0.04);
            setNightEmissive(matByName.mat_perfume_liquid, g, 0.28);
        }
        if (matByName.mat_perfume_brass) matByName.mat_perfume_brass.color.set(p.metal);
        if (matByName.mat_perfume_knurled) matByName.mat_perfume_knurled.color.set(p.metal);
        if (matByName.mat_perfume_dark_metal) matByName.mat_perfume_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_perfume_fabric) matByName.mat_perfume_fabric.color.set(p.fabric);
        if (matByName.mat_perfume_velvet) matByName.mat_perfume_velvet.color.set(p.velvet);
        if (matByName.mat_perfume_plinth) matByName.mat_perfume_plinth.color.set(p.plinth);
        if (matByName.mat_perfume_glow) {
            matByName.mat_perfume_glow.color.set(g);
            setDayEmissive(matByName.mat_perfume_glow, g, 0.25);
            setNightEmissive(matByName.mat_perfume_glow, g, 1.45);
        }
    });

    // ---- 1. Optional Luxury Vanity Pedestal ----
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'perfume_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.030 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthFootLift + L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.095 * S, 0.028 * S, 0.095 * S, 0.010 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`perfume_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.plinthW * 0.40), 0.014 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const rTrimRing = L.rBottleBase + 0.085 * S;
        const trimRingGeo = makeLatheProfile([
            [0, 0],
            [rTrimRing, 0],
            [rTrimRing, 0.016 * S],
            [rTrimRing - 0.014 * S, 0.022 * S],
            [0, 0.022 * S]
        ], 32);
        const trimRing = markNamedPart(makeMesh('perfume_plinth_trim_ring', trimRingGeo, matBrass));
        trimRing.position.set(0, L.plinthTopY - 0.006 * S, 0);
        animGroup.add(trimRing);

        const rGlowRing = rTrimRing - 0.012 * S;
        const glowRingGeo = new THREE.TorusGeometry(rGlowRing, 0.007 * S, 8, 32);
        const glowRing = makeMesh('perfume_plinth_glow_ring', glowRingGeo, matGlow, false);
        glowRing.rotation.x = Math.PI * 0.5;
        glowRing.position.set(0, L.plinthTopY + 0.015 * S, 0);
        animGroup.add(glowRing);

        const rVelvet = L.rBottleBase + 0.052 * S;
        const velvetGeo = makeLatheProfile([
            [0, 0],
            [rVelvet, 0],
            [rVelvet + 0.006 * S, L.velvetH * 0.55],
            [rVelvet - 0.010 * S, L.velvetH],
            [0, L.velvetH]
        ], 32);
        const velvetPad = markNamedPart(makeMesh('perfume_velvet_pad', velvetGeo, matVelvet));
        velvetPad.position.set(0, L.plinthTopY, 0);
        animGroup.add(velvetPad);

        const plaqueHousing = markNamedPart(makeMesh(
            'perfume_plaque_bezel',
            makeRoundedBox(0.32 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.5),
            matBrass
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_perfume_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#17151A';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.metal;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFF6E8';
            ctx2d.font = 'bold 40px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText(pal.title, w * 0.5, h * 0.48, w - 48);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 22px sans-serif';
            ctx2d.fillText('EAU DE PARFUM · 100 ML', w * 0.5, h * 0.78, w - 56);
        }, {
            width: 512, height: 144,
            dayEmissive: pal.metal, dayEmissiveIntensity: 0.12,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('perfume_plaque_face', plaqueHousing, matPlaque, [0.275 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        addAutoCollider(plinth, { name: 'col_perfume_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    // ---- 2. Crystal Flacon Body, Essence Liquid & Dip Tube ----
    const bottleGroup = makeGroup('perfume_bottle_assembly');
    animGroup.add(bottleGroup);

    const baseRimGeo = makeLatheProfile([
        [0, 0],
        [L.rBottleBase + 0.010 * S, 0],
        [L.rBottleBase + 0.014 * S, 0.022 * S],
        [L.rBottleBase + 0.004 * S, 0.036 * S],
        [0, 0.036 * S]
    ], 32);
    const baseRim = markNamedPart(makeMesh('perfume_base_rim_ring', baseRimGeo, matBrass));
    baseRim.position.set(0, L.bottleBaseY, 0);
    bottleGroup.add(baseRim);

    const evalFlaconR = (u) => {
        if (u < 0.12) return L.rBottleBase * (0.98 + 0.12 * (u / 0.12));
        if (u < 0.52) {
            const t = (u - 0.12) / 0.40;
            return L.rBottleBase * 1.10 + (L.rBottleBelly - L.rBottleBase * 1.10) * Math.sin(t * Math.PI * 0.5);
        }
        if (u < 0.84) {
            const t = (u - 0.52) / 0.32;
            const smoothT = t * t * (3 - 2 * t);
            return L.rBottleBelly * (1 - smoothT) + (L.rBottleNeck * 1.28) * smoothT;
        }
        const t = (u - 0.84) / 0.16;
        return L.rBottleNeck * (1.28 - 0.28 * t);
    };

    const flaconPairs = [[0, 0.018 * S]];
    const flaconSteps = 18;
    for (let i = 0; i <= flaconSteps; i++) {
        const u = i / flaconSteps;
        flaconPairs.push([evalFlaconR(u), 0.018 * S + u * (L.bottleH - 0.018 * S)]);
    }
    flaconPairs.push([0, L.bottleH]);
    const flaconGlass = markNamedPart(makeMesh('perfume_flacon_glass', makeLatheProfile(flaconPairs, 28), matGlass));
    flaconGlass.position.set(0, L.bottleBaseY, 0);
    bottleGroup.add(flaconGlass);

    const glassPuntGeo = makeLatheProfile([
        [0, 0.022 * S],
        [L.rBottleBase * 0.90, 0.022 * S],
        [L.rBottleBase * 0.96, 0.072 * S],
        [L.rBottleBase * 0.82, 0.092 * S],
        [0, 0.084 * S]
    ], 24);
    const glassPunt = makeMesh('perfume_glass_punt', glassPuntGeo, matBrass);
    glassPunt.position.set(0, L.bottleBaseY, 0);
    bottleGroup.add(glassPunt);

    const liqStartU = 0.13;
    const liqEndU = 0.72;
    const wallInset = 0.026 * S;
    const liquidPairs = [[0, 0.018 * S + liqStartU * (L.bottleH - 0.018 * S)]];
    for (let i = 0; i <= 12; i++) {
        const u = liqStartU + (liqEndU - liqStartU) * (i / 12);
        const rInner = Math.max(0.025 * S, evalFlaconR(u) - wallInset);
        liquidPairs.push([rInner, 0.018 * S + u * (L.bottleH - 0.018 * S)]);
    }
    const liqTopY = 0.018 * S + liqEndU * (L.bottleH - 0.018 * S);
    liquidPairs.push([Math.max(0.02 * S, evalFlaconR(liqEndU) - wallInset - 0.014 * S), liqTopY - 0.008 * S]);
    liquidPairs.push([0, liqTopY - 0.012 * S]);
    const liquidMesh = markNamedPart(makeMesh('perfume_essence_liquid', makeLatheProfile(liquidPairs, 24), matLiquid));
    liquidMesh.position.set(0, L.bottleBaseY, 0);
    bottleGroup.add(liquidMesh);

    const dipTubePts = [
        [0, L.bottleTopY + 0.010 * S, 0],
        [0.004 * S, L.bottleBaseY + L.bottleH * 0.68, 0.002 * S],
        [0.024 * S, L.bottleBaseY + L.bottleH * 0.36, 0.014 * S],
        [0.068 * S, L.bottleBaseY + 0.105 * S, 0.036 * S]
    ];
    const dipTube = makeMesh('perfume_dip_tube', makeTaperedTube(dipTubePts, 0.0085 * S, 14, 8), matDipTube, false);
    bottleGroup.add(dipTube);

    // Suspended faceted crystal diffuser heart inside the essence (idleMotion showcase core)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bottleBaseY + L.bottleH * 0.44, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.7 }
    }));
    const coreGem = makeMesh('perfume_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0))), matGlow, false);
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);

    // 4 sculpted brass Art-Deco vertical shoulder ribs (4-view framing)
    const ribAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
    for (const [idx, ang] of ribAngles.entries()) {
        const ribPts = [];
        for (let k = 0; k <= 8; k++) {
            const u = 0.06 + (0.86 - 0.06) * (k / 8);
            const r = evalFlaconR(u) + 0.004 * S;
            const y = L.bottleBaseY + 0.018 * S + u * (L.bottleH - 0.018 * S);
            ribPts.push([Math.cos(ang) * r, y, Math.sin(ang) * r]);
        }
        const ribGeo = makeTaperedTube(ribPts, [0.009 * S, 0.014 * S, 0.013 * S, 0.008 * S], 14, 8, { profile: 'd_trim' });
        bottleGroup.add(makeMesh(`perfume_shoulder_rib_${idx}`, ribGeo, matBrass));
    }

    // ---- 3. Front Crest Label & Rear Atelier Plate (Zero Z-Fighting, Back-3/4 Detail) ----
    const labelU = 0.46;
    const labelY = L.bottleBaseY + 0.018 * S + labelU * (L.bottleH - 0.018 * S);
    const rLabelHost = evalFlaconR(labelU);
    const labelW = 0.225 * S * Math.min(1.12, bottleAspect);
    const labelH = 0.255 * S;
    const labelD = 0.036 * S;

    const labelFrameF = markNamedPart(makeMesh(
        'perfume_label_frame_f',
        makeRoundedBox(labelW, labelH, labelD, 0.012 * S, 2, 2.5),
        matBrass
    ));
    labelFrameF.position.set(0, labelY, rLabelHost - 0.008 * S);
    bottleGroup.add(labelFrameF);

    const matLabelFront = makeCanvasDecal('mat_perfume_label_front', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.labelBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = pal.labelInk;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(34, 34, w - 68, h - 68);
        ctx2d.fillStyle = pal.labelInk;
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MAISON L\'OR', w * 0.5, h * 0.28, w - 96);
        ctx2d.fillStyle = pal.metal;
        ctx2d.fillRect(w * 0.25, h * 0.34, w * 0.50, 5);
        ctx2d.fillStyle = pal.labelInk;
        ctx2d.font = 'bold 54px Georgia, serif';
        ctx2d.fillText('No. 09', w * 0.5, h * 0.54, w - 96);
        ctx2d.font = '600 28px Georgia, serif';
        ctx2d.fillText(pal.title, w * 0.5, h * 0.70, w - 96);
        ctx2d.font = '600 22px sans-serif';
        ctx2d.fillText('PARIS · 100 ML', w * 0.5, h * 0.84, w - 96);
    }, { width: 512, height: 512, roughness: 0.45, metalness: 0.05 });

    mountSurfaceDecal('perfume_label_decal_f', labelFrameF, matLabelFront, [labelW * 0.84, labelH * 0.86], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: bottleGroup
    });

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const riv = makeMesh(`perfume_label_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matDarkMetal);
            riv.position.set(sx * (labelW * 0.42), labelY + sy * (labelH * 0.42), rLabelHost + 0.011 * S);
            bottleGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const labelFrameB = markNamedPart(makeMesh(
        'perfume_label_frame_b',
        makeRoundedBox(labelW * 0.76, labelH * 0.56, labelD * 0.85, 0.010 * S, 2, 2.5),
        matBrass
    ));
    labelFrameB.position.set(0, labelY, -(rLabelHost - 0.008 * S));
    bottleGroup.add(labelFrameB);

    const matLabelBack = makeCanvasDecal('mat_perfume_label_back', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.labelBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.labelInk;
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ATELIER RESERVE', w * 0.5, h * 0.36, w - 64);
        ctx2d.font = '600 24px sans-serif';
        ctx2d.fillText('80% VOL · BATCH 0926', w * 0.5, h * 0.62, w - 64);
        ctx2d.fillText('MADE IN FRANCE', w * 0.5, h * 0.82, w - 64);
    }, { width: 512, height: 320, roughness: 0.45, metalness: 0.05 });

    mountSurfaceDecal('perfume_label_decal_b', labelFrameB, matLabelBack, [labelW * 0.64, labelH * 0.44], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: bottleGroup
    });

    // ---- 4. Machined Brass Atomizer Neck, Collar & Spray Nozzle ----
    const neckFerruleGeo = makeLatheProfile([
        [0, 0],
        [L.rBottleNeck * 1.24, 0],
        [L.rBottleNeck * 1.28, L.ferruleH * 0.22],
        [L.rBottleNeck * 1.12, L.ferruleH * 0.42],
        [L.rBottleNeck * 1.16, L.ferruleH * 0.78],
        [L.rBottleNeck * 1.04, L.ferruleH],
        [0, L.ferruleH]
    ], 24);
    const neckFerrule = markNamedPart(makeMesh('perfume_neck_ferrule', neckFerruleGeo, matKnurled));
    neckFerrule.position.set(0, L.bottleTopY - 0.012 * S, 0);
    bottleGroup.add(neckFerrule);

    const ribbonGeo = makeLatheProfile([
        [0, 0],
        [L.rBottleNeck * 1.36, 0.004 * S],
        [L.rBottleNeck * 1.40, 0.022 * S],
        [L.rBottleNeck * 1.32, 0.036 * S],
        [0, 0.036 * S]
    ], 24);
    const neckRibbon = makeMesh('perfume_neck_ribbon', ribbonGeo, matFabric);
    neckRibbon.position.set(0, L.bottleTopY - 0.006 * S, 0);
    bottleGroup.add(neckRibbon);

    const charmMount = makeMesh('perfume_neck_charm_mount', makeRoundedBox(0.034 * S, 0.034 * S, 0.022 * S, 0.006 * S, 2, 2.4), matBrass);
    charmMount.position.set(0, L.bottleTopY + 0.010 * S, L.rBottleNeck * 1.34);
    const charmGem = makeMesh('perfume_neck_charm', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0))), matGlow, false);
    charmGem.position.set(0, L.bottleTopY + 0.010 * S, L.rBottleNeck * 1.48);
    bottleGroup.add(charmMount, charmGem);

    const turretGeo = makeLatheProfile([
        [0, 0],
        [L.rBottleNeck * 0.88, 0],
        [L.rBottleNeck * 0.94, L.turretH * 0.25],
        [L.rBottleNeck * 0.84, L.turretH * 0.76],
        [L.rBottleNeck * 0.96, L.turretH * 0.88],
        [L.rBottleNeck * 0.78, L.turretH],
        [0, L.turretH]
    ], 24);
    const turret = markNamedPart(makeMesh('perfume_atomizer_turret', turretGeo, matBrass));
    turret.position.set(0, L.ferruleTopY - 0.010 * S, 0);
    bottleGroup.add(turret);

    const capCrownGeo = makeLatheProfile([
        [0, 0],
        [L.rBottleNeck * 0.68, 0],
        [L.rBottleNeck * 0.64, 0.020 * S],
        [L.rBottleNeck * 0.42, 0.028 * S],
        [0, 0.030 * S]
    ], 20);
    const capCrown = makeMesh('perfume_cap_crown', capCrownGeo, matKnurled);
    capCrown.position.set(0, L.turretTopY - 0.004 * S, 0);
    bottleGroup.add(capCrown);

    // Forward-facing (+Z) brass trumpet spray nozzle
    const nozzleGeo = makeLatheProfile([
        [0, 0],
        [0.024 * S, 0],
        [0.020 * S, L.nozzleLen * 0.28],
        [0.016 * S, L.nozzleLen * 0.74],
        [0.028 * S, L.nozzleLen * 0.94],
        [0.026 * S, L.nozzleLen],
        [0, L.nozzleLen]
    ], 18);
    const nozzleStem = markNamedPart(makeMesh('perfume_nozzle_stem', nozzleGeo, matBrass));
    nozzleStem.rotation.x = Math.PI * 0.5;
    nozzleStem.position.set(0, L.nozzleY, L.nozzleBaseZ);
    bottleGroup.add(nozzleStem);

    const orificeGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.010 * S, 12);
    const nozzleOrifice = makeMesh('perfume_nozzle_orifice', orificeGeo, matDarkMetal);
    nozzleOrifice.rotation.x = Math.PI * 0.5;
    nozzleOrifice.position.set(0, L.nozzleY, L.nozzleTipZ - 0.002 * S);
    bottleGroup.add(nozzleOrifice);

    // ---- 5. Side Valve Elbow, Braided Hose & Vintage Squeeze Bulb (Macro Asymmetry on -X) ----
    const bulbGroup = makeGroup('perfume_atomizer_bulb_assembly');
    animGroup.add(bulbGroup);

    const elbowPts = [
        [-0.046 * S, L.nozzleY - 0.006 * S, L.bulbZ],
        [-0.092 * S, L.nozzleY - 0.006 * S, L.bulbZ],
        [-0.125 * S, L.nozzleY - 0.022 * S, L.bulbZ]
    ];
    const valveElbow = markNamedPart(makeMesh('perfume_valve_elbow', makeTaperedTube(elbowPts, [0.022 * S, 0.018 * S, 0.016 * S], 10, 10), matBrass));
    bulbGroup.add(valveElbow);

    const hexNutGeo = makeFaceted(new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.024 * S, 6));
    const valveHexNut = makeMesh('perfume_valve_hexnut', hexNutGeo, matDarkMetal);
    valveHexNut.rotation.z = Math.PI * 0.5;
    valveHexNut.position.set(-0.072 * S, L.nozzleY - 0.006 * S, L.bulbZ);
    bulbGroup.add(valveHexNut);

    const hosePts = [
        [-0.118 * S, L.nozzleY - 0.018 * S, L.bulbZ],
        [L.bulbX * 0.58, L.nozzleY - 0.028 * S, L.bulbZ],
        [L.bulbX * 0.94, L.nozzleY - 0.110 * S, L.bulbZ],
        [L.bulbX, L.bulbTopY + 0.014 * S, L.bulbZ]
    ];
    const braidedHose = markNamedPart(makeMesh('perfume_braided_hose', makeTaperedTube(hosePts, 0.015 * S, 18, 10), matFabric));
    bulbGroup.add(braidedHose);

    const bulbFerruleGeo = makeLatheProfile([
        [0, 0],
        [0.036 * S, 0],
        [0.030 * S, 0.022 * S],
        [0.022 * S, 0.044 * S],
        [0, 0.044 * S]
    ], 18);
    const bulbFerrule = makeMesh('perfume_bulb_ferrule', bulbFerruleGeo, matBrass);
    bulbFerrule.position.set(L.bulbX, L.bulbTopY - 0.010 * S, L.bulbZ);
    bulbGroup.add(bulbFerrule);

    const evalBulbR = (u) => {
        if (u < 0.15) return 0.026 * S + (L.rBulb * 0.45 - 0.026 * S) * (u / 0.15);
        if (u < 0.68) {
            const t = (u - 0.15) / 0.53;
            return L.rBulb * (0.45 + 0.55 * Math.sin(t * Math.PI * 0.62));
        }
        const t = (u - 0.68) / 0.32;
        return L.rBulb * 0.96 * Math.cos(t * Math.PI * 0.44);
    };

    const bulbPairs = [[0, L.bulbH]];
    for (let i = 0; i <= 14; i++) {
        const u = i / 14;
        bulbPairs.push([evalBulbR(u), L.bulbH * (1 - u)]);
    }
    bulbPairs.push([0, 0]);
    const squeezeBulb = markNamedPart(makeMesh('perfume_squeeze_bulb', makeLatheProfile(bulbPairs, 24), matFabric));
    squeezeBulb.position.set(L.bulbX, L.bulbBotY, L.bulbZ);
    bulbGroup.add(squeezeBulb);

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const ribPts = [];
        for (let k = 0; k <= 8; k++) {
            const u = 0.08 + 0.84 * (k / 8);
            const r = evalBulbR(u) + 0.002 * S;
            const y = L.bulbTopY - u * L.bulbH;
            ribPts.push([L.bulbX + Math.cos(ang) * r, y, L.bulbZ + Math.sin(ang) * r]);
        }
        bulbGroup.add(makeMesh(`perfume_bulb_rib_${i}`, makeTaperedTube(ribPts, 0.0045 * S, 12, 6), matBrass));
    }

    const finialGeo = makeLatheProfile([
        [0, -0.022 * S],
        [0.022 * S, -0.016 * S],
        [0.032 * S, 0.004 * S],
        [0, 0.008 * S]
    ], 16);
    const bulbFinial = makeMesh('perfume_bulb_finial', finialGeo, matBrass);
    bulbFinial.position.set(L.bulbX, L.bulbBotY, L.bulbZ);
    bulbGroup.add(bulbFinial);

    // ---- 6. Optional Skinned Silk Tassel (tassel_pivot -> tassel_1..3_bone) ----
    if (hasSilkTassel) {
        const tasselPivot = markNamedPart(mountPivotAtLocal('tassel_pivot', animGroup, [L.bulbX, L.bulbBotY - 0.014 * S, L.bulbZ], {
            role: 'cloth_chain', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-25, 25] }
        }));

        const tasselCordPts = [
            [0, 0.008 * S, 0],
            [0, -0.026 * S, 0.002 * S],
            [0, -0.060 * S, 0.004 * S],
            [0, -0.092 * S, 0.006 * S]
        ];
        const tasselRig = makeSkinnedTube('perfume_tassel_cord', tasselCordPts, [0.009 * S, 0.008 * S, 0.008 * S, 0.008 * S], matFabric, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, tubularSeg: 12, radialSeg: 8
        });
        for (const b of tasselRig.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
                axes: ['x', 'y', 'z'], limitsDeg: { x: [-25, 25], y: [-15, 15], z: [-25, 25] }
            });
        }

        const tasselBead = makeMesh('perfume_tassel_bead', new THREE.SphereGeometry(0.018 * S, 12, 10), matBrass);
        tasselBead.position.set(...tasselRig.tipLocalPos);
        tasselRig.tipBone.add(tasselBead);

        const skirtGeo = makeLatheProfile([
            [0, -0.072 * S],
            [0.032 * S, -0.072 * S],
            [0.026 * S, -0.036 * S],
            [0.016 * S, -0.008 * S],
            [0, -0.004 * S]
        ], 18);
        const tasselSkirt = markNamedPart(makeMesh('perfume_tassel_skirt', skirtGeo, matVelvet));
        tasselSkirt.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1] - 0.008 * S, tasselRig.tipLocalPos[2]);
        tasselRig.tipBone.add(tasselSkirt);
    }

    // ---- 7. Standard Sockets & Colliders ----
    addSocket('label_anchor', animGroup, [0, L.turretTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('muzzle_fx', animGroup, [0, L.nozzleY, L.nozzleTipZ + 0.008 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(bottleGroup, { name: 'col_perfume_bottle', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(bulbGroup, { name: 'col_perfume_bulb', type: 'sphere', parentNode: animGroup, layer: 'prop' });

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
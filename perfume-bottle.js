// Asset: perfume_bottle | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Luxury couture crystal perfume flacon with internal liquid, dip tube, velvet bow, optional marble pedestal, and vintage squeeze atomizer.

export const meta = {
    id: 'perfume_bottle',
    name: 'Luxury Couture Perfume Bottle',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product', 'removable_cap'],
    sceneTags: ['ecommerce', 'product', 'perfume', 'fragrance', 'luxury', 'glass', 'cosmetics', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rose_champagne', options: ['rose_champagne', 'midnight_oud', 'emerald_botanical', 'ivory_neroli'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bottleWidth: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.68, step: 0.06 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasAtomizerBulb: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rose Champagne Couture', values: { colorway: 'rose_champagne', accentColor: '', bottleWidth: 0.56, hasPedestal: true, hasAtomizerBulb: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Travel Slim Flacon', values: { colorway: 'ivory_neroli', accentColor: '', bottleWidth: 0.44, hasPedestal: false, hasAtomizerBulb: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Maison Reserve', values: { colorway: 'midnight_oud', accentColor: '', bottleWidth: 0.68, hasPedestal: true, hasAtomizerBulb: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Nocturne Boutique Display', values: { colorway: 'midnight_oud', accentColor: '#FF9E2C', bottleWidth: 0.56, hasPedestal: true, hasAtomizerBulb: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Vintage Atomizer Edition', values: { colorway: 'emerald_botanical', accentColor: '#D4A24C', bottleWidth: 0.50, hasPedestal: false, hasAtomizerBulb: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['luxury_lipstick_tube', 'artisan_scented_candle', 'velvet_jewelry_box', 'designer_handbag_showcase'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, makeSkinnedTube,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rose_champagne', 'midnight_oud', 'emerald_botanical', 'ivory_neroli'], 'rose_champagne');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bottleWidth = clamp(options.bottleWidth, 0.44, 0.68, 0.56);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasAtomizerBulb = options.hasAtomizerBulb !== undefined ? Boolean(options.hasAtomizerBulb) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bottleWidth, hasPedestal, hasAtomizerBulb, nightMode, scale: S });

    const PALETTES = {
        rose_champagne: {
            glass: '#F7E7E4', liquid: '#E49B8F', metal: '#D4A24C', cap: '#F4ECE6',
            velvet: '#7A283B', plinth: '#2A2528', glow: '#FFB870', labelBg: '#FFF8F0', labelInk: '#2B1E22', title: 'ROSE NO. 09', sub: 'EAU DE PARFUM'
        },
        midnight_oud: {
            glass: '#B8C4D8', liquid: '#9A5B2C', metal: '#D8A94E', cap: '#1D212A',
            velvet: '#1E2538', plinth: '#1E2128', glow: '#FF9E2C', labelBg: '#171A21', labelInk: '#F0D59C', title: 'NOCTURNE OUD', sub: 'EXTRAIT DE PARFUM'
        },
        emerald_botanical: {
            glass: '#D6EFE3', liquid: '#3D8C63', metal: '#C99B48', cap: '#1F3A2E',
            velvet: '#1E4A36', plinth: '#262C29', glow: '#6CE5B1', labelBg: '#F6F3EA', labelInk: '#1D3329', title: 'VERT BOTANIQUE', sub: 'EAU DE TOILETTE'
        },
        ivory_neroli: {
            glass: '#F5F2EB', liquid: '#E3C170', metal: '#C8A464', cap: '#EFE9DE',
            velvet: '#6C5846', plinth: '#36322E', glow: '#FFE299', labelBg: '#FCFBF7', labelInk: '#3A3128', title: 'NEROLI BLANC', sub: 'EAU DE PARFUM'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rose_champagne;
    const metalHex = resolveHex(accentColor, pal.metal);
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasPedestal ? 0.145 * S : 0;
    const padH = hasPedestal ? 0.026 * S : 0;
    const baseY = plinthH + padH;
    const bodyW = bottleWidth * S;
    const bodyH = 0.56 * S;
    const bodyD = 0.28 * S;
    const puntH = 0.085 * S;
    const shoulderH = 0.075 * S;
    const neckH = 0.085 * S;
    const collarH = 0.078 * S;
    const nozzleH = 0.068 * S;
    const capH = 0.215 * S;
    const shoulderY = baseY + puntH + bodyH - 0.012 * S;
    const neckY = shoulderY + shoulderH - 0.012 * S;
    const collarY = neckY + neckH - 0.014 * S;
    const nozzleY = collarY + collarH - 0.008 * S;
    const capY = collarY + collarH - 0.006 * S;
    const capTopY = capY + capH;

    const L = strictLayout({
        S,
        plinthW: Math.max(0.76 * S, bodyW + 0.22 * S),
        plinthH,
        plinthD: 0.54 * S,
        padH,
        baseY,
        bodyW,
        bodyH,
        bodyD,
        puntH,
        liquidH: bodyH * 0.72,
        shoulderH,
        shoulderY,
        neckH,
        neckY,
        rNeck: 0.078 * S,
        collarH,
        collarY,
        rCollar: 0.090 * S,
        nozzleH,
        nozzleY,
        rNozzle: 0.048 * S,
        capH,
        capY,
        capTopY,
        capW: 0.22 * S,
        capD: 0.20 * S,
        rJewel: 0.056 * S,
        rBulb: 0.088 * S
    });

    const matGlass = makeMat('mat_bottle_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide,
        hdrClearcoat: 0.95, hdrClearcoatRoughness: 0.05, transparentLayer: 'outer', renderOrder: 6
    });
    const matLiquid = makeMat('mat_perfume_liquid', 'primary_surface', {
        color: pal.liquid, roughness: 0.14, metalness: 0.10, hdrClearcoat: 0.85,
        emissive: pal.liquid, emissiveIntensity: nightMode ? 0.18 : 0.04,
        dayEmissive: pal.liquid, dayEmissiveIntensity: 0.04, nightEmissive: pal.liquid, nightEmissiveIntensity: 0.18
    });
    const matMetal = makeMat('mat_gilded_metal', 'metal_hardware', {
        color: metalHex, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matCap = makeMat('mat_cap_crystal', 'secondary_trim', {
        color: pal.cap, roughness: 0.16, metalness: 0.14, hdrClearcoat: 0.78
    });
    const matVelvet = makeMat('mat_velvet_pad', 'cloth_accent', {
        color: pal.velvet, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPlinth = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'stone'
    });
    const matDarkTrim = makeMat('mat_nozzle_orifice', 'secondary_trim', {
        color: '#22242A', roughness: 0.72, metalness: 0.12
    });
    const matGlow = makeMat('mat_accent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rose_champagne;
        const mHex = rHex(applied.accentColor, p.metal);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bottle_glass) matByName.mat_bottle_glass.color.set(p.glass);
        if (matByName.mat_perfume_liquid) {
            matByName.mat_perfume_liquid.color.set(p.liquid);
            setDayEmissive(matByName.mat_perfume_liquid, p.liquid, 0.04);
            setNightEmissive(matByName.mat_perfume_liquid, p.liquid, 0.18);
        }
        if (matByName.mat_gilded_metal) matByName.mat_gilded_metal.color.set(mHex);
        if (matByName.mat_cap_crystal) matByName.mat_cap_crystal.color.set(p.cap);
        if (matByName.mat_velvet_pad) matByName.mat_velvet_pad.color.set(p.velvet);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.plinth);
        if (matByName.mat_accent_glow) {
            matByName.mat_accent_glow.color.set(gHex);
            setDayEmissive(matByName.mat_accent_glow, gHex, 0.25);
            setNightEmissive(matByName.mat_accent_glow, gHex, 1.45);
        }
    });

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'perfume_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const padW = L.plinthW - 0.075 * S;
        const padD = L.plinthD - 0.075 * S;
        const trimRing = makeMesh(
            'perfume_plinth_trim_ring',
            makeRoundedBox(padW + 0.024 * S, 0.018 * S, padD + 0.024 * S, 0.018 * S, 2, 2.55),
            matMetal
        );
        trimRing.position.set(0, L.plinthH + 0.004 * S, 0);

        const velvetPad = markNamedPart(makeMesh(
            'perfume_plinth_velvet_pad',
            makeRoundedBox(padW, L.padH + 0.008 * S, padD, 0.016 * S, 2, 2.45),
            matVelvet
        ));
        velvetPad.position.set(0, L.plinthH + L.padH * 0.5 - 0.002 * S, 0);

        const glowStrip = makeMesh(
            'perfume_plinth_glow_strip',
            makeRoundedBox(L.plinthW - 0.04 * S, 0.010 * S, L.plinthD - 0.04 * S, 0.016 * S, 2, 2.5),
            matGlow,
            false
        );
        glowStrip.position.set(0, L.plinthH - 0.018 * S, 0);
        animGroup.add(trimRing, velvetPad, glowStrip);

        const footGeo = makeRoundedBox(0.095 * S, 0.026 * S, 0.095 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`perfume_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'perfume_plaque_bezel',
            makeRoundedBox(0.30 * S, 0.082 * S, 0.036 * S, 0.010 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#151316';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = metalHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFF5E1';
            ctx2d.font = 'bold 42px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('MAISON LUMIERE', w * 0.5, h * 0.40, w - 56);
            ctx2d.fillStyle = metalHex;
            ctx2d.font = '600 22px sans-serif';
            ctx2d.fillText('PARIS  ·  100 ML  ·  3.4 FL.OZ', w * 0.5, h * 0.74, w - 56);
        }, { width: 512, height: 160, roughness: 0.24, metalness: 0.25, dayEmissive: glowHex, dayEmissiveIntensity: 0.08, nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true });
        mountSurfaceDecal('perfume_plaque_face', plaqueHousing, matPlaque, [0.255 * S, 0.058 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const punt = markNamedPart(makeMesh(
        'perfume_glass_punt',
        makeRoundedBox(L.bodyW * 0.96, L.puntH, L.bodyD * 0.94, 0.028 * S, 3, 2.55, 1.04),
        matCap
    ));
    punt.position.set(0, L.baseY + L.puntH * 0.5 - 0.004 * S, 0);

    const bodyCenterY = L.baseY + L.puntH + L.bodyH * 0.5 - 0.012 * S;
    const flaconBody = markNamedPart(makeMesh(
        'perfume_flacon_body',
        makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.058 * S, 3, 2.55, 0.96),
        matGlass
    ));
    flaconBody.position.set(0, bodyCenterY, 0);

    const liquidY = L.baseY + L.puntH + L.liquidH * 0.5 + 0.006 * S;
    const liquidCore = markNamedPart(makeMesh(
        'perfume_liquid_core',
        makeRoundedBox(L.bodyW * 0.80, L.liquidH, L.bodyD * 0.74, 0.036 * S, 3, 2.45, 0.98),
        matLiquid
    ));
    liquidCore.position.set(0, liquidY, 0);

    const liquidMeniscus = makeMesh(
        'perfume_liquid_meniscus',
        makeRoundedBox(L.bodyW * 0.81, 0.018 * S, L.bodyD * 0.75, 0.008 * S, 2, 2.4),
        matLiquid
    );
    liquidMeniscus.position.set(0, L.baseY + L.puntH + L.liquidH + 0.006 * S, 0);

    const dipTube = makeMesh(
        'perfume_dip_tube',
        makeTaperedTube([
            [0, L.collarY, 0],
            [0, L.shoulderY - 0.02 * S, 0],
            [0.012 * S, bodyCenterY, 0.004 * S],
            [L.bodyW * 0.24, L.baseY + L.puntH + 0.028 * S, 0.010 * S]
        ], [0.011 * S, 0.010 * S, 0.010 * S, 0.009 * S], 14, 8),
        matCap
    );

    const shoulderArch = markNamedPart(makeMesh(
        'perfume_shoulder_arch',
        makeRoundedBox(L.bodyW * 0.82, L.shoulderH, L.bodyD * 0.82, 0.030 * S, 3, 2.5, 0.68),
        matGlass
    ));
    shoulderArch.position.set(0, L.shoulderY + L.shoulderH * 0.5, 0);
    animGroup.add(punt, flaconBody, liquidCore, liquidMeniscus, dipTube, shoulderArch);

    for (const sx of [-1, 1]) {
        const flute = makeMesh(
            `perfume_side_flute_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.032 * S, L.bodyH * 0.84, L.bodyD * 0.58, 0.012 * S, 2, 2.5),
            matMetal
        );
        flute.position.set(sx * (L.bodyW * 0.5 - 0.004 * S), bodyCenterY, 0);
        animGroup.add(flute);

        const rearRib = makeMesh(
            `perfume_rear_rib_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.028 * S, L.bodyH * 0.76, 0.024 * S, 0.008 * S, 2, 2.45),
            matMetal
        );
        rearRib.position.set(sx * (L.bodyW * 0.34), bodyCenterY, -L.bodyD * 0.5 - 0.002 * S);
        animGroup.add(rearRib);
    }

    const labelW = Math.min(L.bodyW * 0.64, 0.34 * S);
    const labelH = L.bodyH * 0.56;
    const frontRecess = markNamedPart(makeMesh(
        'perfume_front_recess_frame',
        makeRecessedPanel(labelW, labelH, 0.026 * S, 0.018 * S, 0.010 * S, 0.005 * S),
        matMetal
    ));
    frontRecess.position.set(0, bodyCenterY + 0.01 * S, L.bodyD * 0.5 + 0.006 * S);
    animGroup.add(frontRecess);

    const matFrontLabel = makeCanvasDecal('mat_front_label', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.labelBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = metalHex;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(36, 36, w - 72, h - 72);
        ctx2d.fillStyle = metalHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 68);
        ctx2d.lineTo(w * 0.5 + 22, 92);
        ctx2d.lineTo(w * 0.5, 116);
        ctx2d.lineTo(w * 0.5 - 22, 92);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.labelInk;
        ctx2d.font = 'bold 46px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.title, w * 0.5, h * 0.44, w - 96);
        ctx2d.strokeStyle = metalHex;
        ctx2d.lineWidth = 3;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.25, h * 0.56);
        ctx2d.lineTo(w * 0.75, h * 0.56);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.labelInk;
        ctx2d.font = '600 24px sans-serif';
        ctx2d.fillText(pal.sub, w * 0.5, h * 0.67, w - 96);
        ctx2d.font = '500 20px Georgia, serif';
        ctx2d.fillText('MAISON LUMIERE · PARIS', w * 0.5, h * 0.82, w - 96);
    }, { width: 512, height: 512, roughness: 0.55, metalness: 0.08 });
    mountSurfaceDecal('perfume_front_label_decal', frontRecess, matFrontLabel, [labelW - 0.040 * S, labelH - 0.040 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const studGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`perfume_label_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matMetal);
            stud.position.set(sx * (labelW * 0.44), bodyCenterY + 0.01 * S + sy * (labelH * 0.44), L.bodyD * 0.5 + 0.018 * S);
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    const rearW = Math.min(L.bodyW * 0.50, 0.26 * S);
    const rearH = L.bodyH * 0.34;
    const rearRecess = makeMesh(
        'perfume_rear_recess_frame',
        makeRecessedPanel(rearW, rearH, 0.022 * S, 0.014 * S, 0.008 * S, 0.004 * S),
        matMetal
    );
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(0, bodyCenterY, -L.bodyD * 0.5 - 0.005 * S);
    animGroup.add(rearRecess);

    const matBackLabel = makeCanvasDecal('mat_back_label', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.labelBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = metalHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.labelInk;
        ctx2d.font = 'bold 30px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('NOTES OLFACTIVES', w * 0.5, h * 0.28, w - 64);
        ctx2d.font = '500 22px sans-serif';
        ctx2d.fillText('BERGAMOT · DAMASK ROSE · AMBER', w * 0.5, h * 0.54, w - 64);
        ctx2d.fillText('BATCH NO. 0426 · 80% VOL', w * 0.5, h * 0.78, w - 64);
    }, { width: 512, height: 320, roughness: 0.58, metalness: 0.06 });
    mountSurfaceDecal('perfume_rear_label_decal', rearRecess, matBackLabel, [rearW - 0.032 * S, rearH - 0.032 * S], {
        face: '-z', insideRecess: true, recessDepth: 0.008 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const neckGeo = makeLatheProfile([
        [0, 0],
        [L.rNeck * 1.18, 0],
        [L.rNeck * 1.05, L.neckH * 0.25],
        [L.rNeck * 0.92, L.neckH * 0.65],
        [L.rNeck * 1.02, L.neckH],
        [0, L.neckH]
    ], 18);
    const neckMesh = markNamedPart(makeMesh('perfume_neck_glass', neckGeo, matGlass));
    neckMesh.position.set(0, L.neckY, 0);

    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rCollar * 1.04, 0],
        [L.rCollar * 1.08, L.collarH * 0.18],
        [L.rCollar * 0.96, L.collarH * 0.45],
        [L.rCollar * 1.04, L.collarH * 0.84],
        [L.rCollar * 0.90, L.collarH],
        [0, L.collarH]
    ], 20);
    const collarMesh = markNamedPart(makeMesh('perfume_collar_band', collarGeo, matMetal));
    collarMesh.position.set(0, L.collarY, 0);

    const ringTopGeo = new THREE.TorusGeometry(L.rCollar * 1.02, 0.009 * S, 8, 20);
    const ringBotGeo = new THREE.TorusGeometry(L.rCollar * 1.06, 0.010 * S, 8, 20);
    const collarRingTop = makeMesh('perfume_collar_ring_top', ringTopGeo, matMetal);
    collarRingTop.rotation.x = Math.PI * 0.5;
    collarRingTop.position.set(0, L.collarY + L.collarH * 0.84, 0);
    const collarRingBot = makeMesh('perfume_collar_ring_bot', ringBotGeo, matMetal);
    collarRingBot.rotation.x = Math.PI * 0.5;
    collarRingBot.position.set(0, L.collarY + L.collarH * 0.14, 0);
    ringTopGeo.dispose();
    ringBotGeo.dispose();

    const ribbonBandGeo = makeLatheProfile([
        [0, 0],
        [L.rNeck * 1.12, 0],
        [L.rNeck * 1.16, 0.022 * S],
        [L.rNeck * 1.12, 0.044 * S],
        [0, 0.044 * S]
    ], 18);
    const ribbonBand = makeMesh('perfume_silk_ribbon_band', ribbonBandGeo, matVelvet);
    ribbonBand.position.set(0, L.neckY + L.neckH * 0.28, 0);

    const bowAnchorY = L.neckY + L.neckH * 0.46;
    const bowAnchorZ = L.rNeck * 1.14;
    const bowAnchorX = 0.022 * S;
    const ribbonKnot = makeMesh('perfume_ribbon_knot', makeRoundedBox(0.042 * S, 0.036 * S, 0.032 * S, 0.012 * S, 2, 2.3), matVelvet);
    ribbonKnot.position.set(bowAnchorX, bowAnchorY, bowAnchorZ);
    const bowLoopGeo = makeRoundedBox(0.088 * S, 0.048 * S, 0.024 * S, 0.014 * S, 2, 2.35);
    const bowL = makeMesh('perfume_ribbon_bow_l', bowLoopGeo, matVelvet);
    bowL.position.set(bowAnchorX + 0.056 * S, bowAnchorY + 0.008 * S, bowAnchorZ + 0.002 * S);
    bowL.rotation.set(0.08, -0.22, 0.20);
    const bowR = makeMesh('perfume_ribbon_bow_r', bowLoopGeo, matVelvet);
    bowR.position.set(bowAnchorX - 0.054 * S, bowAnchorY + 0.005 * S, bowAnchorZ + 0.004 * S);
    bowR.rotation.set(0.08, 0.24, -0.18);
    bowLoopGeo.dispose();

    const tailL = makeMesh(
        'perfume_ribbon_tail_l',
        makeTaperedTube([
            [bowAnchorX + 0.012 * S, bowAnchorY - 0.010 * S, bowAnchorZ],
            [bowAnchorX + 0.045 * S, bowAnchorY - 0.075 * S, bowAnchorZ + 0.032 * S],
            [bowAnchorX + 0.068 * S, bowAnchorY - 0.145 * S, bowAnchorZ + 0.048 * S]
        ], [0.018 * S, 0.022 * S, 0.025 * S], 10, 6, { profile: 'ribbon', aspect: 0.35, widthHint: [1, 0, 0] }),
        matVelvet
    );
    const tailR = makeMesh(
        'perfume_ribbon_tail_r',
        makeTaperedTube([
            [bowAnchorX - 0.012 * S, bowAnchorY - 0.010 * S, bowAnchorZ],
            [bowAnchorX - 0.034 * S, bowAnchorY - 0.062 * S, bowAnchorZ + 0.028 * S],
            [bowAnchorX - 0.048 * S, bowAnchorY - 0.118 * S, bowAnchorZ + 0.044 * S]
        ], [0.016 * S, 0.020 * S, 0.022 * S], 10, 6, { profile: 'ribbon', aspect: 0.35, widthHint: [1, 0, 0] }),
        matVelvet
    );

    const nozzleGeo = makeLatheProfile([
        [0, 0],
        [L.rNozzle * 0.96, 0],
        [L.rNozzle, L.nozzleH * 0.18],
        [L.rNozzle, L.nozzleH * 0.88],
        [L.rNozzle * 0.82, L.nozzleH],
        [0, L.nozzleH]
    ], 16);
    const nozzleMesh = markNamedPart(makeMesh('perfume_sprayer_nozzle', nozzleGeo, matMetal));
    nozzleMesh.position.set(0, L.nozzleY, 0);

    const orificeGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.014 * S, 8);
    const orificeMesh = makeMesh('perfume_nozzle_orifice', orificeGeo, matDarkTrim);
    orificeMesh.rotation.x = Math.PI * 0.5;
    orificeMesh.position.set(0, L.nozzleY + L.nozzleH * 0.55, L.rNozzle - 0.002 * S);
    orificeGeo.dispose();

    animGroup.add(neckMesh, collarMesh, collarRingTop, collarRingBot, ribbonBand, ribbonKnot, bowL, bowR, tailL, tailR, nozzleMesh, orificeMesh);

    const capPivot = markNamedPart(mountPivotAtLocal('cap_pivot', animGroup, [0, L.capY, 0], {
        role: 'cap_lift',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, 0.22 * S] },
        defaultOpenRatio: 0
    }));

    const capBase = makeMesh(
        'perfume_cap_base',
        makeRoundedBox(L.capW * 0.86, 0.032 * S, L.capD * 0.86, 0.010 * S, 2, 2.55),
        matMetal
    );
    capBase.position.set(0, 0.016 * S, 0);

    const capBody = markNamedPart(makeMesh(
        'perfume_cap_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH * 0.58, L.capD, 0.028 * S, 2, 2.6, 1.08)),
        matCap
    ));
    capBody.position.set(0, 0.026 * S + L.capH * 0.29, 0);

    const crownY = 0.026 * S + L.capH * 0.58;
    const crownRingGeo = new THREE.TorusGeometry(L.rJewel * 1.18, 0.012 * S, 8, 18);
    const crownRing = makeMesh('perfume_cap_crown_ring', crownRingGeo, matMetal);
    crownRing.rotation.x = Math.PI * 0.5;
    crownRing.position.set(0, crownY + 0.006 * S, 0);
    crownRingGeo.dispose();

    const prongGeo = makeRoundedBox(0.016 * S, 0.072 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const prong = makeMesh(`perfume_cap_prong_${i}`, prongGeo, matMetal);
        prong.position.set(Math.cos(ang) * L.rJewel * 1.15, crownY + 0.036 * S, Math.sin(ang) * L.rJewel * 1.15);
        prong.rotation.z = -Math.cos(ang) * 0.18;
        prong.rotation.x = Math.sin(ang) * 0.18;
        capPivot.add(prong);
    }
    prongGeo.dispose();
    capPivot.add(capBase, capBody, crownRing);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', capPivot, [0, crownY + 0.048 * S, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const jewelMesh = makeMesh(
        'perfume_core_jewel',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rJewel, 0))),
        matGlow,
        false
    );
    corePivot.add(jewelMesh);

    if (hasAtomizerBulb) {
        const bulbCenterX = -(L.bodyW * 0.5 + 0.14 * S);
        const bulbCenterY = L.shoulderY + 0.08 * S;
        const bulbCenterZ = -0.02 * S;

        const atomizerStem = markNamedPart(makeMesh(
            'perfume_atomizer_stem',
            makeTaperedTube([
                [-L.rCollar * 0.85, L.collarY + L.collarH * 0.55, 0],
                [-L.rCollar * 1.55, L.collarY + L.collarH * 0.58, -0.008 * S],
                [bulbCenterX + L.rBulb * 0.82, bulbCenterY + 0.03 * S, bulbCenterZ]
            ], [0.018 * S, 0.015 * S, 0.020 * S], 14, 8),
            matMetal
        ));

        const bulbGeo = makeLatheProfile([
            [0, -L.rBulb * 1.18],
            [L.rBulb * 0.34, -L.rBulb * 1.12],
            [L.rBulb * 0.88, -L.rBulb * 0.65],
            [L.rBulb * 1.02, -L.rBulb * 0.08],
            [L.rBulb * 0.86, L.rBulb * 0.55],
            [L.rBulb * 0.36, L.rBulb * 1.02],
            [0, L.rBulb * 1.10]
        ], 18);
        const bulbMesh = markNamedPart(makeMesh('perfume_atomizer_bulb', bulbGeo, matVelvet));
        bulbMesh.position.set(bulbCenterX, bulbCenterY, bulbCenterZ);
        bulbMesh.rotation.z = -0.32;

        const ferruleGeo = makeLatheProfile([
            [0, 0],
            [0.032 * S, 0],
            [0.036 * S, 0.024 * S],
            [0.028 * S, 0.044 * S],
            [0, 0.044 * S]
        ], 14);
        const bulbFerrule = makeMesh('perfume_atomizer_ferrule', ferruleGeo, matMetal);
        bulbFerrule.position.set(bulbCenterX - 0.030 * S, bulbCenterY - L.rBulb * 1.06, bulbCenterZ);
        bulbFerrule.rotation.z = -0.20;
        animGroup.add(atomizerStem, bulbMesh, bulbFerrule);

        const tasselStartY = bulbCenterY - L.rBulb * 1.08;
        const tasselX = bulbCenterX - 0.034 * S;
        makeSkinnedTube('perfume_atomizer_tassel', [
            [tasselX, tasselStartY, bulbCenterZ],
            [tasselX - 0.008 * S, tasselStartY - 0.08 * S, bulbCenterZ + 0.006 * S],
            [tasselX - 0.004 * S, tasselStartY - 0.16 * S, bulbCenterZ + 0.010 * S],
            [tasselX, tasselStartY - 0.24 * S, bulbCenterZ + 0.008 * S]
        ], [0.014 * S, 0.022 * S, 0.028 * S, 0.018 * S], matVelvet, {
            boneCount: 3,
            bonePrefix: 'tassel',
            parent: animGroup,
            tubularSeg: 12,
            radialSeg: 8
        });
    }

    addSocket('label_anchor', animGroup, [0, L.capTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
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
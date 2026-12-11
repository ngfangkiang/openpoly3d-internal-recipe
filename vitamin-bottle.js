// Asset: vitamin_bottle | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'vitamin_bottle',
    name: 'Daily Multivitamin Bottle',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_display', 'supplement_bottle'],
    sceneTags: ['ecommerce', 'product', 'vitamin', 'supplement', 'bottle', 'health', 'wellness', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amber_apotheca', options: ['amber_apotheca', 'citrus_vitc', 'clinical_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bottleHeight: { type: 'number', group: 'proportion', default: 0.88, min: 0.72, max: 1.06, step: 0.04 },
        capsuleCount: { type: 'number', group: 'structure', default: 14, min: 0, max: 20, step: 2 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Amber Apotheca Hero',
            values: { colorway: 'amber_apotheca', accentColor: '', bottleHeight: 0.88, capsuleCount: 14, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Clinical Bottle',
            values: { colorway: 'clinical_mint', accentColor: '', bottleHeight: 0.72, capsuleCount: 8, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Citrus Display',
            values: { colorway: 'citrus_vitc', accentColor: '', bottleHeight: 1.06, capsuleCount: 20, hasPedestal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Illuminated Showcase',
            values: { colorway: 'amber_apotheca', accentColor: '#FF9E2C', bottleHeight: 0.92, capsuleCount: 16, hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Standalone Citrus Bottle',
            values: { colorway: 'citrus_vitc', accentColor: '#3FB950', bottleHeight: 0.80, capsuleCount: 12, hasPedestal: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['vitamin_pill_organizer', 'protein_shaker_bottle', 'serum_dropper_bottle', 'wellness_gift_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amber_apotheca', 'citrus_vitc', 'clinical_mint'], 'amber_apotheca');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bottleHeight = clamp(options.bottleHeight, 0.72, 1.06, 0.88);
    const capsuleCount = clampInt(options.capsuleCount, 0, 20, 14);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bottleHeight, capsuleCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        amber_apotheca: {
            glass: '#B86424', labelBg: '#FFF6E5', labelInk: '#2B2118',
            cap: '#2D2724', metal: '#D4A24C', plinth: '#262322',
            capA: '#FF9E2C', capB: '#FFF4DC', glow: '#FF9E2C', title: 'VITA D3+'
        },
        citrus_vitc: {
            glass: '#E69A32', labelBg: '#FFFBF2', labelInk: '#2E2314',
            cap: '#F5EFE6', metal: '#D4A24C', plinth: '#2B2825',
            capA: '#F26B2E', capB: '#FFD859', glow: '#FFB830', title: 'VIT-C 1000'
        },
        clinical_mint: {
            glass: '#7AC4B8', labelBg: '#F4FAF8', labelInk: '#1A302C',
            cap: '#EBF4F2', metal: '#B8C4D0', plinth: '#232C30',
            capA: '#3B8C5A', capB: '#EEF7F4', glow: '#00E5FF', title: 'MULTI PRO'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.amber_apotheca;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const bodyH = bottleHeight * S;
    const rBody = 0.245 * S;
    const rNeck = 0.148 * S;
    const rCap = 0.172 * S;
    const capH = 0.145 * S;
    const plinthH = 0.14 * S;
    const padH = 0.022 * S;
    const bottleY0 = hasPedestal ? (plinthH + padH - 0.008 * S) : 0;

    const L = strictLayout({
        S,
        bodyH,
        rBody,
        rNeck,
        rCap,
        capH,
        rLabel: rBody + 0.0045 * S,
        labelBotY: bodyH * 0.15,
        labelTopY: bodyH * 0.67,
        shoulderBotY: bodyH * 0.72,
        neckBotY: bodyH * 0.87,
        neckTopY: bodyH,
        totalBottleH: bodyH + capH * 0.86,
        plinthW: 0.78 * S,
        plinthH,
        plinthD: 0.64 * S,
        padH,
        bottleY0,
        rCapsule: 0.036 * S,
        capsuleHalfLen: 0.056 * S,
        rOrbit: rBody + 0.095 * S,
        capsuleCount,
        hasPedestal
    });

    const matGlass = makeMat('mat_vitamin_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.09, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide,
        hdrClearcoat: 0.92, renderOrder: 4
    });
    const matLabelPaper = makeMat('mat_vitamin_label_paper', 'primary_surface', {
        color: pal.labelBg, roughness: 0.74, metalness: 0.02, microKind: 'cloth'
    });
    const matCapPoly = makeMat('mat_vitamin_cap', 'secondary_trim', {
        color: pal.cap, roughness: 0.56, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_vitamin_foil_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_vitamin_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matCapsuleA = makeMat('mat_vitamin_capsule_a', 'organic_skin', {
        color: pal.capA, roughness: 0.16, metalness: 0.04, hdrClearcoat: 0.85, aoMode: 'warm'
    });
    const matCapsuleB = makeMat('mat_vitamin_capsule_b', 'cloth_accent', {
        color: pal.capB, roughness: 0.22, metalness: 0.03, hdrClearcoat: 0.70, aoMode: 'warm'
    });
    const matGlow = makeMat('mat_vitamin_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amber_apotheca;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vitamin_glass) matByName.mat_vitamin_glass.color.set(p.glass);
        if (matByName.mat_vitamin_label_paper) matByName.mat_vitamin_label_paper.color.set(p.labelBg);
        if (matByName.mat_vitamin_cap) matByName.mat_vitamin_cap.color.set(p.cap);
        if (matByName.mat_vitamin_foil_metal) matByName.mat_vitamin_foil_metal.color.set(p.metal);
        if (matByName.mat_vitamin_plinth) matByName.mat_vitamin_plinth.color.set(p.plinth);
        if (matByName.mat_vitamin_capsule_a) matByName.mat_vitamin_capsule_a.color.set(p.capA);
        if (matByName.mat_vitamin_capsule_b) matByName.mat_vitamin_capsule_b.color.set(p.capB);
        if (matByName.mat_vitamin_glow) {
            matByName.mat_vitamin_glow.color.set(g);
            setDayEmissive(matByName.mat_vitamin_glow, g, 0.25);
            setNightEmissive(matByName.mat_vitamin_glow, g, 1.40);
        }
    });

    const segLathe = lodSeg(24, 14);

    if (L.hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const plinthRim = makeMesh(
            'showcase_plinth_rim',
            makeRoundedBox(L.plinthW - 0.036 * S, 0.018 * S, L.plinthD - 0.036 * S, 0.024 * S, 2, 2.5),
            matMetal
        );
        plinthRim.position.set(0, L.plinthH - 0.002 * S, 0);
        animGroup.add(plinthRim);

        const coasterGeo = makeLatheProfile([
            [0, 0],
            [L.rBody + 0.032 * S, 0],
            [L.rBody + 0.038 * S, 0.008 * S],
            [L.rBody + 0.026 * S, L.padH],
            [0, L.padH]
        ], segLathe);
        const coaster = makeMesh('showcase_bottle_coaster', coasterGeo, matPlinth);
        coaster.position.set(0, L.plinthH - 0.004 * S, 0);
        animGroup.add(coaster);
        coasterGeo.dispose();

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0.013 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.088 * S, 0.038 * S, 0.010 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaqueDecal = makeCanvasDecal('mat_vitamin_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#14181E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(28, 30, 12, h - 60);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(`${pal.title} · 60 CAPS`, 58, h * 0.42, w - 84);
            ctx2d.fillStyle = '#B8C4D0';
            ctx2d.font = '600 24px sans-serif';
            ctx2d.fillText('DAILY WELLNESS FORMULA', 58, h * 0.74, w - 84);
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaqueDecal, [0.31 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const ledBar = makeMesh(
            'showcase_plinth_led_bar',
            makeRoundedBox(L.plinthW * 0.62, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.4),
            matGlow, false
        );
        ledBar.position.set(0, 0.022 * S, L.plinthD * 0.5 + 0.002 * S);
        animGroup.add(ledBar);
    }

    const glassProfile = [
        [0, 0],
        [L.rBody * 0.84, 0],
        [L.rBody * 0.96, 0.022 * S],
        [L.rBody, 0.062 * S],
        [L.rBody, L.shoulderBotY],
        [L.rBody * 0.94, L.shoulderBotY + (L.neckBotY - L.shoulderBotY) * 0.36],
        [L.rBody * 0.76, L.shoulderBotY + (L.neckBotY - L.shoulderBotY) * 0.74],
        [L.rNeck, L.neckBotY],
        [L.rNeck, L.neckTopY - 0.024 * S],
        [L.rNeck + 0.012 * S, L.neckTopY - 0.014 * S],
        [L.rNeck + 0.008 * S, L.neckTopY],
        [0, L.neckTopY]
    ];
    const bottleGlass = markNamedPart(makeMesh('bottle_glass_shell', makeLatheProfile(glassProfile, segLathe), matGlass));
    bottleGlass.position.set(0, L.bottleY0, 0);
    animGroup.add(bottleGlass);

    const baseRingGeo = makeLatheProfile([
        [0, 0],
        [L.rBody * 0.88, 0],
        [L.rBody * 0.94, 0.014 * S],
        [L.rBody * 0.82, 0.024 * S],
        [0, 0.024 * S]
    ], segLathe);
    const baseRing = makeMesh('bottle_base_heel', baseRingGeo, matMetal);
    baseRing.position.set(0, L.bottleY0 + 0.002 * S, 0);
    animGroup.add(baseRing);
    baseRingGeo.dispose();

    const neckCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rNeck + 0.018 * S, 0],
        [L.rNeck + 0.022 * S, 0.016 * S],
        [L.rNeck + 0.014 * S, 0.032 * S],
        [0, 0.032 * S]
    ], segLathe);
    const neckCollar = makeMesh('bottle_neck_collar', neckCollarGeo, matMetal);
    neckCollar.position.set(0, L.bottleY0 + L.neckBotY - 0.006 * S, 0);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    const tamperGeo = makeLatheProfile([
        [0, 0],
        [L.rCap * 0.97, 0],
        [L.rCap * 0.99, 0.018 * S],
        [L.rCap * 0.95, 0.030 * S],
        [0, 0.030 * S]
    ], segLathe);
    const tamperRing = makeMesh('bottle_tamper_seal_ring', tamperGeo, matCapPoly);
    tamperRing.position.set(0, L.bottleY0 + L.neckBotY + 0.026 * S, 0);
    animGroup.add(tamperRing);
    tamperGeo.dispose();

    const labelGeo = makeLatheProfile([
        [0, L.labelBotY],
        [L.rLabel, L.labelBotY],
        [L.rLabel, L.labelTopY],
        [0, L.labelTopY]
    ], segLathe);
    const labelBand = markNamedPart(makeMesh('bottle_label_band', labelGeo, matLabelPaper));
    labelBand.position.set(0, L.bottleY0, 0);
    animGroup.add(labelBand);
    labelGeo.dispose();

    const trimRingGeo = makeLatheProfile([
        [0, 0],
        [L.rLabel + 0.004 * S, 0],
        [L.rLabel + 0.004 * S, 0.016 * S],
        [0, 0.016 * S]
    ], segLathe);
    const labelTrimBot = makeMesh('bottle_label_trim_bot', trimRingGeo, matMetal);
    labelTrimBot.position.set(0, L.bottleY0 + L.labelBotY - 0.004 * S, 0);
    const labelTrimTop = makeMesh('bottle_label_trim_top', trimRingGeo, matMetal);
    labelTrimTop.position.set(0, L.bottleY0 + L.labelTopY - 0.012 * S, 0);
    animGroup.add(labelTrimBot, labelTrimTop);
    trimRingGeo.dispose();

    const labelH = L.labelTopY - L.labelBotY;
    const matFrontLabel = makeCanvasDecal('mat_vitamin_front_label', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.labelBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.capA;
        ctx2d.fillRect(0, 0, w, 74);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PURE WELLNESS LABS', w * 0.5, 38, w - 40);

        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, 198, 78, 0, Math.PI * 2);
        ctx2d.fillStyle = pal.capA;
        ctx2d.fill();
        ctx2d.lineWidth = 8;
        ctx2d.strokeStyle = pal.metal;
        ctx2d.stroke();

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.fillText('V+', w * 0.5, 202, 120);

        ctx2d.fillStyle = pal.labelInk;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.fillText(pal.title, w * 0.5, 328, w - 48);

        ctx2d.fillStyle = pal.metal;
        ctx2d.fillRect(w * 0.22, 366, w * 0.56, 6);

        ctx2d.fillStyle = pal.labelInk;
        ctx2d.font = '600 28px sans-serif';
        ctx2d.fillText('IMMUNE · ENERGY · FOCUS', w * 0.5, 410, w - 48);
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('60 SOFTGEL CAPSULES', w * 0.5, 456, w - 60);
    }, { width: 512, height: 512, roughness: 0.68, metalness: 0.04 });

    mountSurfaceDecal('bottle_front_label_decal', labelBand, matFrontLabel, [L.rLabel * 1.48, labelH * 0.84], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', conformSegX: 12, conformSegY: 4, parent: animGroup
    });

    const matBackLabel = makeCanvasDecal('mat_vitamin_back_facts', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.labelBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.labelInk;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = pal.labelInk;
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'top';
        ctx2d.fillText('Supplement Facts', 44, 42, w - 88);
        ctx2d.fillRect(44, 92, w - 88, 12);

        const rows = [
            ['Vitamin C', '1000 mg', '1111%'],
            ['Vitamin D3', '50 mcg', '250%'],
            ['Zinc Citrate', '15 mg', '136%'],
            ['Vitamin B12', '24 mcg', '1000%']
        ];
        ctx2d.font = '600 24px sans-serif';
        for (let i = 0; i < rows.length; i++) {
            const ry = 122 + i * 54;
            ctx2d.fillText(rows[i][0], 46, ry, 210);
            ctx2d.fillText(rows[i][1], 270, ry, 110);
            ctx2d.fillText(rows[i][2], 392, ry, 80);
            ctx2d.fillRect(44, ry + 36, w - 88, 3);
        }

        for (let b = 0; b < 26; b++) {
            const bw = (b % 3 === 0) ? 7 : 4;
            ctx2d.fillRect(104 + b * 12, 366, bw, 88);
        }
    }, { width: 512, height: 512, roughness: 0.72, metalness: 0.02 });

    mountSurfaceDecal('bottle_back_facts_decal', labelBand, matBackLabel, [L.rLabel * 1.42, labelH * 0.82], {
        face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', conformSegX: 12, conformSegY: 4, parent: animGroup
    });

    const capPivot = markNamedPart(mountPivotAtLocal('cap_pivot', animGroup, [0, L.bottleY0 + L.neckTopY - 0.018 * S, 0], {
        role: 'cap_twist', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const capProfile = [
        [0, 0],
        [L.rCap, 0],
        [L.rCap + 0.004 * S, 0.014 * S],
        [L.rCap + 0.004 * S, L.capH - 0.024 * S],
        [L.rCap - 0.016 * S, L.capH],
        [0, L.capH]
    ];
    const capBody = markNamedPart(makeMesh('bottle_cap_body', makeLatheProfile(capProfile, segLathe), matCapPoly));
    capPivot.add(capBody);

    const capCrownGeo = makeLatheProfile([
        [0, 0],
        [L.rCap * 0.86, 0],
        [L.rCap * 0.88, 0.010 * S],
        [L.rCap * 0.80, 0.014 * S],
        [0, 0.014 * S]
    ], segLathe);
    const capCrown = makeMesh('bottle_cap_crown_ring', capCrownGeo, matMetal);
    capCrown.position.set(0, L.capH - 0.006 * S, 0);
    capPivot.add(capCrown);
    capCrownGeo.dispose();

    const matCapTopDecal = makeCanvasDecal('mat_vitamin_cap_top', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.cap;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.metal;
        ctx2d.fillRect(w * 0.45, h * 0.28, w * 0.10, h * 0.44);
        ctx2d.fillRect(w * 0.28, h * 0.45, w * 0.44, h * 0.10);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.25 });

    const capFlatDia = (L.rCap - 0.016 * S) * 2;
    mountSurfaceDecal('bottle_cap_top_decal', capCrown, matCapTopDecal, [capFlatDia * 0.78, capFlatDia * 0.78], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: capPivot
    });

    const ribCount = 12;
    const ribGeo = makeRoundedBox(0.018 * S, L.capH * 0.74, 0.018 * S, 0.005 * S, 1, 2.3);
    for (let i = 0; i < ribCount; i++) {
        const ang = (i / ribCount) * Math.PI * 2;
        const rib = makeMesh(`bottle_cap_rib_${i}`, ribGeo, matCapPoly);
        rib.position.set(Math.sin(ang) * (L.rCap + 0.003 * S), L.capH * 0.46, Math.cos(ang) * (L.rCap + 0.003 * S));
        rib.rotation.y = ang;
        capPivot.add(rib);
    }
    ribGeo.dispose();

    if (L.capsuleCount > 0) {
        const halfCapProfile = [
            [0, 0],
            [L.rCapsule, 0],
            [L.rCapsule, L.capsuleHalfLen * 0.58],
            [L.rCapsule * 0.86, L.capsuleHalfLen * 0.84],
            [L.rCapsule * 0.46, L.capsuleHalfLen * 0.97],
            [0, L.capsuleHalfLen]
        ];
        const capHalfGeo = makeLatheProfile(halfCapProfile, lodSeg(12, 8));

        const innerCapCount = L.hasPedestal && L.capsuleCount >= 4 ? L.capsuleCount - 2 : L.capsuleCount;
        const maxInnerR = L.rBody - L.capsuleHalfLen - 0.026 * S;
        const layerStartY = L.bottleY0 + 0.058 * S;
        const layerStepY = L.rCapsule * 1.85;

        for (let i = 0; i < innerCapCount; i++) {
            const layer = Math.floor(i / 5);
            const slot = i % 5;
            const ringR = slot === 0 ? 0 : Math.min(maxInnerR, (0.48 + (layer % 2) * 0.24) * maxInnerR);
            const ang = slot * (Math.PI * 0.5) + layer * 0.72 + (rand() - 0.5) * 0.28;
            const cy = Math.min(L.bottleY0 + L.shoulderBotY - 0.05 * S, layerStartY + layer * layerStepY);
            const cx = Math.cos(ang) * ringR;
            const cz = Math.sin(ang) * ringR;
            const rx = 0.75 + (rand() - 0.5) * 0.70;
            const ry = rand() * Math.PI * 2;
            const rz = (rand() - 0.5) * 0.95;

            const capHalfTop = makeMesh(`vitamin_capsule_${i}_a`, capHalfGeo, matCapsuleA);
            capHalfTop.position.set(cx, cy, cz);
            capHalfTop.rotation.set(rx, ry, rz);
            const capHalfBot = makeMesh(`vitamin_capsule_${i}_b`, capHalfGeo, matCapsuleB);
            capHalfBot.position.set(cx, cy, cz);
            capHalfBot.rotation.set(rx, ry, rz);
            capHalfBot.rotateX(Math.PI);
            animGroup.add(capHalfTop, capHalfBot);
        }

        if (L.hasPedestal && L.capsuleCount >= 4) {
            const heroCaps = [
                { x: L.rBody + 0.072 * S, z: 0.145 * S, yaw: 0.42 },
                { x: -(L.rBody + 0.068 * S), z: 0.172 * S, yaw: -0.68 }
            ];
            for (let k = 0; k < heroCaps.length; k++) {
                const hc = heroCaps[k];
                const hy = L.plinthH + L.rCapsule * 0.90;
                const heroA = makeMesh(`showcase_hero_capsule_${k}_a`, capHalfGeo, matCapsuleA);
                heroA.position.set(hc.x, hy, hc.z);
                heroA.rotation.set(Math.PI * 0.5, 0, hc.yaw);
                const heroB = makeMesh(`showcase_hero_capsule_${k}_b`, capHalfGeo, matCapsuleB);
                heroB.position.set(hc.x, hy, hc.z);
                heroB.rotation.set(Math.PI * 0.5, 0, hc.yaw);
                heroB.rotateX(Math.PI);
                animGroup.add(heroA, heroB);
            }
        }
        capHalfGeo.dispose();
    }

    if (L.hasPedestal) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bottleY0 + L.bodyH * 0.56, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.7 }
        }));
        const orbitGeo = new THREE.TorusGeometry(L.rOrbit, 0.011 * S, 8, lodSeg(28, 16));
        const orbitRing = makeMesh('showcase_orbit_ring', orbitGeo, matMetal);
        orbitRing.rotation.set(Math.PI * 0.5 + 0.24, 0, -0.18);
        orbitRing.userData.allowFloat = true;
        ringPivot.add(orbitRing);
        orbitGeo.dispose();

        const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
        for (const sgn of [-1, 1]) {
            const spark = makeMesh(`showcase_orbit_spark_${sgn > 0 ? 'l' : 'r'}`, sparkGeo, matGlow, false);
            spark.position.set(sgn * L.rOrbit, sgn * 0.062 * S, 0);
            spark.userData.allowFloat = true;
            ringPivot.add(spark);
        }
        sparkGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.bottleY0 + L.totalBottleH + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_vitamin_bottle_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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
// Asset: vitamin_supplement_bottle | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial product showcase: apothecary vitamin bottle, child-safe ribbed cap, 512px front/back labels, studio plinth & two-tone capsules.
// Archetype: #9 web3d_showcase | Rig: handheld_showcase | Shading: hybrid

export const meta = {
    id: 'vitamin_supplement_bottle',
    name: 'Vitamin Supplement Bottle',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_display', 'openable_cap'],
    sceneTags: ['ecommerce', 'product', 'vitamin', 'supplement', 'bottle', 'wellness', 'clinical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amber_apothecary', options: ['amber_apothecary', 'clinical_white', 'emerald_herbal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bottleWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasSpilledCapsules: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amber Apothecary Hero', values: { colorway: 'amber_apothecary', accentColor: '', bottleWidth: 1.0, hasPedestal: true, hasSpilledCapsules: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Clinical Bottle', values: { colorway: 'clinical_white', accentColor: '', bottleWidth: 0.85, hasPedestal: false, hasSpilledCapsules: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Herbal Reserve', values: { colorway: 'emerald_herbal', accentColor: '', bottleWidth: 1.15, hasPedestal: true, hasSpilledCapsules: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Studio Display', values: { colorway: 'amber_apothecary', accentColor: '#FF9E2C', bottleWidth: 1.05, hasPedestal: true, hasSpilledCapsules: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Clinical Plinth', values: { colorway: 'clinical_white', accentColor: '#00E5FF', bottleWidth: 0.92, hasPedestal: true, hasSpilledCapsules: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['skincare_serum_dropper', 'protein_shaker_bottle', 'herbal_tea_tin', 'digital_smart_scale'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amber_apothecary', 'clinical_white', 'emerald_herbal'], 'amber_apothecary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bottleWidth = clamp(options.bottleWidth, 0.85, 1.18, 1.0);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasSpilledCapsules = options.hasSpilledCapsules !== undefined ? Boolean(options.hasSpilledCapsules) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bottleWidth, hasPedestal, hasSpilledCapsules, nightMode, scale: S });

    const PALETTES = {
        amber_apothecary: {
            bottle: '#8A4318', cap: '#2A2E35', metal: '#D4A24C', label: '#F6EFE2',
            plinth: '#262B33', capHalf: '#D95B26', softgel: '#E89B22', glow: '#FF9E2C',
            badgeBg: '#231C18', badgeFg: '#F6EFE2', brandCode: 'D3 + K2'
        },
        clinical_white: {
            bottle: '#EEF3F7', cap: '#1F6EC4', metal: '#B8C4D0', label: '#FFFFFF',
            plinth: '#232A34', capHalf: '#2F6FD6', softgel: '#3FA7D6', glow: '#00E5FF',
            badgeBg: '#12263A', badgeFg: '#FFFFFF', brandCode: 'MULTI+'
        },
        emerald_herbal: {
            bottle: '#1D5E41', cap: '#382B22', metal: '#CFA052', label: '#F4F1E4',
            plinth: '#222A27', capHalf: '#3B8C5A', softgel: '#D8A634', glow: '#4CE08A',
            badgeBg: '#152B21', badgeFg: '#F4F1E4', brandCode: 'OMEGA-3'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.amber_apothecary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthH: 0.14 * S,
        rPlinth: 0.44 * S,
        plinthPadH: 0.018 * S,
        rBody: 0.235 * bottleWidth * S,
        bodyH: 0.72 * S,
        shoulderY: 0.56 * S,
        rNeck: 0.145 * bottleWidth * S,
        neckTopY: 0.80 * S,
        rLabel: (0.235 * bottleWidth + 0.008) * S,
        labelBotY: 0.12 * S,
        labelTopY: 0.52 * S,
        rCap: (0.162 * bottleWidth + 0.012) * S,
        capH: 0.155 * S,
        capBaseY: 0.775 * S,
        capTopY: 0.930 * S,
        rCapsule: 0.032 * S,
        capsuleHalfL: 0.048 * S,
        bottleBaseY: hasPedestal ? (0.14 + 0.012) * S : 0,
        smooth: roleProfile.smoothness
    });

    const matBottle = makeMat('mat_bottle_body', 'primary_surface', {
        color: pal.bottle, roughness: 0.16, metalness: 0.06,
        hdrClearcoat: 0.92, hdrClearcoatRoughness: 0.08
    });
    const matCap = makeMat('mat_bottle_cap', 'secondary_trim', {
        color: pal.cap, roughness: 0.46, metalness: 0.04,
        microKind: 'knurled_grip', normalScale: 0.35
    });
    const matMetal = makeMat('mat_bottle_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLabelPaper = makeMat('mat_label_paper', 'cloth_accent', {
        color: pal.label, roughness: 0.78, metalness: 0.02,
        microKind: 'cloth', normalScale: 0.22
    });
    const matPlinth = makeMat('mat_showcase_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04,
        microKind: 'rubber', normalScale: 0.30
    });
    const matCapHalfColor = makeMat('mat_capsule_color', 'organic_skin', {
        color: pal.capHalf, roughness: 0.28, metalness: 0.04,
        hdrClearcoat: 0.75, hdrClearcoatRoughness: 0.12
    });
    const matCapHalfCream = makeMat('mat_capsule_cream', 'primary_surface', {
        color: '#FFF6E5', roughness: 0.34, metalness: 0.02,
        hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.16
    });
    const matSoftgel = makeMat('mat_vitamin_softgel', 'emissive_core', {
        color: pal.softgel, roughness: 0.14, metalness: 0.08,
        emissive: pal.softgel, emissiveIntensity: nightMode ? 0.45 : 0.12,
        dayEmissive: pal.softgel, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.softgel, nightEmissiveIntensity: 0.45
    });
    const matGlassCup = makeMat('mat_dosage_glass', 'glass_clear', {
        color: '#D8F1FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_showcase_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amber_apothecary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bottle_body) matByName.mat_bottle_body.color.set(p.bottle);
        if (matByName.mat_bottle_cap) matByName.mat_bottle_cap.color.set(p.cap);
        if (matByName.mat_bottle_metal) matByName.mat_bottle_metal.color.set(p.metal);
        if (matByName.mat_label_paper) matByName.mat_label_paper.color.set(p.label);
        if (matByName.mat_showcase_plinth) matByName.mat_showcase_plinth.color.set(p.plinth);
        if (matByName.mat_capsule_color) matByName.mat_capsule_color.color.set(p.capHalf);
        if (matByName.mat_vitamin_softgel) {
            matByName.mat_vitamin_softgel.color.set(p.softgel);
            setDayEmissive(matByName.mat_vitamin_softgel, p.softgel, 0.12);
            setNightEmissive(matByName.mat_vitamin_softgel, p.softgel, 0.45);
        }
        if (matByName.mat_showcase_glow) {
            matByName.mat_showcase_glow.color.set(g);
            setDayEmissive(matByName.mat_showcase_glow, g, 0.28);
            setNightEmissive(matByName.mat_showcase_glow, g, 1.45);
        }
    });

    const segMain = lodSeg(30, 18);
    const segSmall = lodSeg(16, 10);

    let plinthMesh = null;
    if (hasPedestal) {
        const plinthPairs = [
            [0, 0],
            [L.rPlinth * 0.96, 0],
            [L.rPlinth, 0.022 * S],
            [L.rPlinth, L.plinthH * 0.52],
            [L.rPlinth * 0.95, L.plinthH * 0.56],
            [L.rPlinth * 0.95, L.plinthH * 0.72],
            [L.rPlinth * 0.98, L.plinthH * 0.78],
            [L.rPlinth * 0.96, L.plinthH],
            [0, L.plinthH]
        ];
        plinthMesh = markNamedPart(makeMesh('showcase_plinth', makeLatheProfile(plinthPairs, segMain), matPlinth));
        animGroup.add(plinthMesh);

        const padPairs = [
            [0, L.plinthH - 0.004 * S],
            [L.rPlinth * 0.86, L.plinthH - 0.004 * S],
            [L.rPlinth * 0.88, L.plinthH + L.plinthPadH * 0.55],
            [L.rPlinth * 0.84, L.plinthH + L.plinthPadH],
            [0, L.plinthH + L.plinthPadH]
        ];
        animGroup.add(makeMesh('plinth_top_pad', makeLatheProfile(padPairs, segMain), matCap));

        const ledRingGeo = new THREE.TorusGeometry(L.rPlinth * 0.962, 0.009 * S, 8, segMain);
        ledRingGeo.rotateX(Math.PI * 0.5);
        const ledRing = makeMesh('plinth_led_ring', ledRingGeo, matGlow, false);
        ledRing.position.set(0, L.plinthH * 0.64, 0);
        animGroup.add(ledRing);
        ledRingGeo.dispose();

        const footGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.010 * S, 2, L.smooth);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const foot = makeMesh(`plinth_foot_${i + 1}`, footGeo, matMetal);
            foot.position.set(Math.cos(ang) * L.rPlinth * 0.78, 0.012 * S, Math.sin(ang) * L.rPlinth * 0.78);
            foot.rotation.y = -ang;
            animGroup.add(foot);
        }
        footGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.32 * S, 0.088 * S, 0.044 * S, 0.012 * S, 2, L.smooth), matMetal));
        mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.012 * S, [0, -0.012 * S, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.badgeBg;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = pal.badgeFg;
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(`VITA+ ${pal.brandCode}`, w * 0.5, h * 0.40, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px sans-serif';
            ctx2d.fillText('120 CAPSULES · LAB TESTED', w * 0.5, h * 0.73, w - 56);
        }, {
            width: 512, height: 144,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueBezel, matPlaque, [0.275 * S, 0.066 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearPlate = makeMesh('plinth_rear_plate', makeRoundedBox(0.20 * S, 0.056 * S, 0.028 * S, 0.008 * S, 2, L.smooth), matMetal);
        mountOnBounds(rearPlate, plinthMesh, '-z', 0.010 * S, [0, -0.014 * S, 0], animGroup);

        addAutoCollider(plinthMesh, { name: 'col_showcase_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    const bottleGroup = markNamedPart(makeGroup('vitamin_bottle_group'));
    bottleGroup.position.set(0, L.bottleBaseY, 0);
    animGroup.add(bottleGroup);

    const bottlePairs = [
        [0, 0.010 * S],
        [L.rBody * 0.62, 0.010 * S],
        [L.rBody * 0.74, 0],
        [L.rBody * 0.88, 0],
        [L.rBody * 0.97, 0.028 * S],
        [L.rBody, 0.070 * S],
        [L.rBody, L.shoulderY],
        [L.rBody * 0.96, L.shoulderY + 0.045 * S],
        [L.rBody * 0.82, L.shoulderY + 0.095 * S],
        [L.rNeck * 1.06, L.bodyH - 0.022 * S],
        [L.rNeck, L.bodyH],
        [L.rNeck, L.neckTopY],
        [L.rNeck * 0.86, L.neckTopY],
        [0, L.neckTopY - 0.012 * S]
    ];
    const bottleBody = markNamedPart(makeMesh('bottle_main_body', makeLatheProfile(bottlePairs, segMain), matBottle));
    bottleGroup.add(bottleBody);

    const heelRingGeo = new THREE.TorusGeometry(L.rBody * 0.96, 0.011 * S, 8, segMain);
    heelRingGeo.rotateX(Math.PI * 0.5);
    const heelRing = makeMesh('bottle_heel_ring', heelRingGeo, matMetal);
    heelRing.position.set(0, 0.032 * S, 0);
    bottleGroup.add(heelRing);
    heelRingGeo.dispose();

    const neckThreadGeo = new THREE.TorusGeometry(L.rNeck * 1.03, 0.008 * S, 8, segMain);
    neckThreadGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 2; i++) {
        const thread = makeMesh(`bottle_neck_thread_${i + 1}`, neckThreadGeo, matBottle);
        thread.position.set(0, L.bodyH + (0.022 + i * 0.026) * S, 0);
        bottleGroup.add(thread);
    }
    neckThreadGeo.dispose();

    const tamperPairs = [
        [L.rNeck * 1.02, L.capBaseY - 0.026 * S],
        [L.rCap * 0.95, L.capBaseY - 0.026 * S],
        [L.rCap * 0.97, L.capBaseY - 0.010 * S],
        [L.rCap * 0.95, L.capBaseY + 0.004 * S],
        [L.rNeck * 1.02, L.capBaseY + 0.004 * S]
    ];
    bottleGroup.add(makeMesh('bottle_tamper_ring', makeLatheProfile(tamperPairs, segMain), matMetal));

    const labelPairs = [
        [L.rBody - 0.002 * S, L.labelBotY],
        [L.rLabel, L.labelBotY + 0.005 * S],
        [L.rLabel, L.labelTopY - 0.005 * S],
        [L.rBody - 0.002 * S, L.labelTopY]
    ];
    const labelSleeve = markNamedPart(makeMesh('bottle_label_sleeve', makeLatheProfile(labelPairs, segMain), matLabelPaper));
    bottleGroup.add(labelSleeve);

    const trimRingGeo = new THREE.TorusGeometry(L.rLabel + 0.003 * S, 0.0065 * S, 8, segMain);
    trimRingGeo.rotateX(Math.PI * 0.5);
    const labelTrimBot = makeMesh('bottle_label_trim_bot', trimRingGeo, matMetal);
    labelTrimBot.position.set(0, L.labelBotY + 0.005 * S, 0);
    const labelTrimTop = makeMesh('bottle_label_trim_top', trimRingGeo, matMetal);
    labelTrimTop.position.set(0, L.labelTopY - 0.005 * S, 0);
    bottleGroup.add(labelTrimBot, labelTrimTop);
    trimRingGeo.dispose();

    const labelH = (L.labelTopY - L.labelBotY) * 0.86;
    const labelW = L.rLabel * 1.48;
    const matFrontLabel = makeCanvasDecal('mat_front_label_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.label;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.badgeBg;
        ctx2d.fillRect(0, 0, w, h * 0.24);
        ctx2d.fillStyle = pal.metal;
        ctx2d.fillRect(0, h * 0.24, w, 10);
        ctx2d.fillStyle = pal.badgeFg;
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('VITA+ LABS', w * 0.5, h * 0.125, w - 48);

        ctx2d.fillStyle = pal.capHalf;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.48, 72, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 52px sans-serif';
        ctx2d.fillText('+', w * 0.5, h * 0.485, 96);

        ctx2d.fillStyle = '#1E242B';
        ctx2d.font = 'bold 48px sans-serif';
        ctx2d.fillText(pal.brandCode, w * 0.5, h * 0.72, w - 48);
        ctx2d.fillStyle = '#525C68';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('DAILY IMMUNE & VITALITY', w * 0.5, h * 0.83, w - 48);
        ctx2d.fillStyle = pal.metal;
        ctx2d.fillRect(48, h * 0.90, w - 96, 12);
    }, { width: 512, height: 512, roughness: 0.74 });

    mountSurfaceDecal('bottle_front_label', labelSleeve, matFrontLabel, [labelW, labelH], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: true, parent: bottleGroup
    });

    const matBackLabel = makeCanvasDecal('mat_back_label_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.label;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E242B';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = '#1E242B';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SUPPLEMENT FACTS', 44, 68, w - 88);
        ctx2d.fillRect(40, 96, w - 80, 8);
        const rows = [
            ['Vitamin D3', '2000 IU  250%'],
            ['Vitamin C', '500 mg   555%'],
            ['Zinc Citrate', '15 mg    136%'],
            ['Magnesium', '120 mg    29%']
        ];
        ctx2d.font = 'bold 24px sans-serif';
        rows.forEach(([k, v], idx) => {
            const ry = 148 + idx * 54;
            ctx2d.fillStyle = '#2B323B';
            ctx2d.fillText(k, 44, ry, 210);
            ctx2d.textAlign = 'right';
            ctx2d.fillText(v, w - 44, ry, 210);
            ctx2d.textAlign = 'left';
            ctx2d.fillStyle = '#B8BEC6';
            ctx2d.fillRect(44, ry + 26, w - 88, 3);
        });
        ctx2d.fillStyle = '#1E242B';
        for (let b = 0; b < 28; b++) {
            const bw = (b % 3 === 0) ? 7 : 4;
            ctx2d.fillRect(54 + b * 14, h - 108, bw, 58);
        }
    }, { width: 512, height: 512, roughness: 0.78 });

    mountSurfaceDecal('bottle_back_label', labelSleeve, matBackLabel, [labelW * 0.94, labelH * 0.94], {
        face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: true, parent: bottleGroup
    });

    const sealStrap = makeMesh('neck_seal_cord', makeTaperedTube([
        [L.rNeck * 0.98, L.bodyH - 0.005 * S, 0],
        [L.rBody * 0.86, L.shoulderY + 0.068 * S, 0.045 * S],
        [L.rBody * 0.98, L.shoulderY - 0.015 * S, 0.068 * S]
    ], [0.009 * S, 0.008 * S, 0.008 * S], 10, 8), matMetal);
    bottleGroup.add(sealStrap);

    const sealDiscPairs = [
        [0, -0.010 * S],
        [0.042 * S, -0.010 * S],
        [0.046 * S, 0],
        [0.042 * S, 0.010 * S],
        [0, 0.010 * S]
    ];
    const sealMedallion = markNamedPart(makeMesh('neck_quality_seal', makeLatheProfile(sealDiscPairs, segSmall), matMetal));
    sealMedallion.position.set(L.rBody * 0.98, L.shoulderY - 0.025 * S, 0.072 * S);
    sealMedallion.rotation.set(0.18, 0.35, -Math.PI * 0.42);
    bottleGroup.add(sealMedallion);

    const capPivot = markNamedPart(mountPivotAtLocal('cap_pivot', bottleGroup, [0, L.capBaseY, 0], {
        role: 'cap_twist', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const capPairs = [
        [0, 0.012 * S],
        [L.rCap * 0.92, 0.012 * S],
        [L.rCap, 0],
        [L.rCap, L.capH - 0.024 * S],
        [L.rCap * 0.92, L.capH],
        [L.rCap * 0.78, L.capH],
        [L.rCap * 0.74, L.capH - 0.010 * S],
        [0, L.capH - 0.010 * S]
    ];
    const capBody = markNamedPart(makeMesh('bottle_cap_body', makeLatheProfile(capPairs, segMain), matCap));
    capPivot.add(capBody);

    const ribCount = 14;
    const ribGeo = makeRoundedBox(0.016 * S, L.capH * 0.72, 0.018 * S, 0.004 * S, 1, 2.2);
    for (let i = 0; i < ribCount; i++) {
        const ang = (i / ribCount) * Math.PI * 2;
        const rib = makeMesh(`cap_grip_rib_${i + 1}`, ribGeo, matCap);
        rib.position.set(Math.sin(ang) * (L.rCap - 0.002 * S), L.capH * 0.46, Math.cos(ang) * (L.rCap - 0.002 * S));
        rib.rotation.y = ang;
        capPivot.add(rib);
    }
    ribGeo.dispose();

    const capTrimGeo = new THREE.TorusGeometry(L.rCap * 0.86, 0.007 * S, 8, segMain);
    capTrimGeo.rotateX(Math.PI * 0.5);
    const capTopRing = makeMesh('cap_top_trim_ring', capTrimGeo, matMetal);
    capTopRing.position.set(0, L.capH - 0.002 * S, 0);
    capPivot.add(capTopRing);
    capTrimGeo.dispose();

    const capTopDiam = L.rCap * 1.32;
    const matCapTop = makeCanvasDecal('mat_cap_top_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.cap;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, -0.4, Math.PI * 1.15);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PUSH & TURN', w * 0.5, h * 0.5, w * 0.56);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42 });

    mountSurfaceDecal('bottle_cap_top_medallion', capBody, matCapTop, [capTopDiam, capTopDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: capPivot
    });

    if (hasPedestal) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bottleBaseY + L.shoulderY * 0.72, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.7 }
        }));
        const orbitGeo = new THREE.TorusGeometry(L.rBody * 1.48, 0.010 * S, 8, segMain);
        const orbitMesh = makeMesh('showcase_orbit_ring', orbitGeo, matMetal);
        orbitMesh.rotation.set(Math.PI * 0.44, 0, 0.22);
        ringPivot.add(orbitMesh);
        orbitGeo.dispose();

        const orbGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
        const orbA = makeMesh('showcase_orbit_bead_a', orbGeo, matGlow, false);
        orbA.position.set(L.rBody * 1.48, 0.04 * S, 0);
        const orbB = makeMesh('showcase_orbit_bead_b', orbGeo, matMetal);
        orbB.position.set(-L.rBody * 1.48, -0.04 * S, 0);
        ringPivot.add(orbA, orbB);
        orbGeo.dispose();
    }

    if (hasSpilledCapsules) {
        const capHalfTopPairs = [
            [0, 0],
            [L.rCapsule, 0],
            [L.rCapsule, L.capsuleHalfL * 0.55],
            [L.rCapsule * 0.88, L.capsuleHalfL * 0.80],
            [L.rCapsule * 0.52, L.capsuleHalfL * 0.95],
            [0, L.capsuleHalfL]
        ];
        const capHalfBotPairs = [
            [0, -L.capsuleHalfL],
            [L.rCapsule * 0.50, -L.capsuleHalfL * 0.95],
            [L.rCapsule * 0.84, -L.capsuleHalfL * 0.80],
            [L.rCapsule * 0.93, -L.capsuleHalfL * 0.55],
            [L.rCapsule * 0.93, 0.004 * S],
            [0, 0.004 * S]
        ];
        const capTopGeo = makeLatheProfile(capHalfTopPairs, segSmall);
        const capBotGeo = makeLatheProfile(capHalfBotPairs, segSmall);

        const capsuleLayout = [
            { x: -L.rBody * 1.18, z: L.rBody * 0.72, yaw: 0.55 },
            { x: -L.rBody * 0.86, z: L.rBody * 1.06, yaw: -0.92 },
            { x: L.rBody * 1.12, z: L.rBody * 0.84, yaw: 1.15 }
        ];
        capsuleLayout.forEach((c, idx) => {
            const cg = makeGroup(`vitamin_capsule_${idx + 1}`);
            cg.position.set(c.x, L.bottleBaseY + L.rCapsule * 0.94, c.z);
            cg.rotation.set(Math.PI * 0.5, c.yaw, 0);
            cg.add(makeMesh(`vitamin_capsule_${idx + 1}_top`, capTopGeo, matCapHalfColor));
            cg.add(makeMesh(`vitamin_capsule_${idx + 1}_bot`, capBotGeo, matCapHalfCream));
            animGroup.add(cg);
        });
        capTopGeo.dispose();
        capBotGeo.dispose();

        const softgelPairs = [
            [0, -0.044 * S],
            [0.018 * S, -0.036 * S],
            [0.028 * S, -0.014 * S],
            [0.028 * S, 0.014 * S],
            [0.018 * S, 0.036 * S],
            [0, 0.044 * S]
        ];
        const softgelGeo = makeLatheProfile(softgelPairs, segSmall);
        const sg1 = makeMesh('vitamin_softgel_1', softgelGeo, matSoftgel);
        sg1.position.set(L.rBody * 0.76, L.bottleBaseY + 0.025 * S, L.rBody * 1.14);
        sg1.rotation.set(Math.PI * 0.5, 0.42, 0.12);
        const sg2 = makeMesh('vitamin_softgel_2', softgelGeo, matSoftgel);
        sg2.position.set(-L.rBody * 1.24, L.bottleBaseY + 0.025 * S, -L.rBody * 0.35);
        sg2.rotation.set(Math.PI * 0.5, -0.68, 0);
        animGroup.add(sg1, sg2);
        softgelGeo.dispose();

        const cupPairs = [
            [0, 0],
            [0.078 * S, 0],
            [0.095 * S, 0.145 * S],
            [0.088 * S, 0.148 * S],
            [0.072 * S, 0.012 * S],
            [0, 0.012 * S]
        ];
        const dosageCup = markNamedPart(makeMesh('dosage_measuring_cup', makeLatheProfile(cupPairs, segSmall), matGlassCup, false));
        dosageCup.position.set(L.rBody * 1.26, L.bottleBaseY, -L.rBody * 0.28);
        animGroup.add(dosageCup);

        const cupRimGeo = new THREE.TorusGeometry(0.091 * S, 0.005 * S, 8, segSmall);
        cupRimGeo.rotateX(Math.PI * 0.5);
        const cupRim = makeMesh('dosage_cup_rim', cupRimGeo, matMetal);
        cupRim.position.set(L.rBody * 1.26, L.bottleBaseY + 0.145 * S, -L.rBody * 0.28);
        animGroup.add(cupRim);
        cupRimGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.bottleBaseY + L.capTopY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('pickup_center', animGroup, [0, L.bottleBaseY + L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(bottleGroup, { name: 'col_bottle_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
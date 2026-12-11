// Asset: amber_supplement_pill_jar | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: #9 web3d_showcase | Rig: handheld_showcase | Sub-Category: commercial_product

export const meta = {
    id: 'amber_supplement_pill_jar',
    name: 'Amber Supplement Pill Jar',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'ecommerce_product', 'openable_cap'],
    sceneTags: ['ecommerce', 'product', 'supplement', 'amber_glass', 'pill_jar', 'wellness', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apothecary_amber', options: ['apothecary_amber', 'botanical_emerald', 'cobalt_clinical'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        jarHeight: { type: 'number', group: 'proportion', default: 0.76, min: 0.62, max: 0.94, step: 0.04 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasTamperSeal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Apothecary Amber Studio', values: { colorway: 'apothecary_amber', accentColor: '', jarHeight: 0.76, hasPedestal: true, hasTamperSeal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Clinical Bottle', values: { colorway: 'cobalt_clinical', accentColor: '', jarHeight: 0.62, hasPedestal: false, hasTamperSeal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Reserve Edition', values: { colorway: 'apothecary_amber', accentColor: '#FF9E2C', jarHeight: 0.94, hasPedestal: true, hasTamperSeal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Botanical Glow', values: { colorway: 'botanical_emerald', accentColor: '#00E5FF', jarHeight: 0.76, hasPedestal: true, hasTamperSeal: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Emerald Apothecary', values: { colorway: 'botanical_emerald', accentColor: '#D4A24C', jarHeight: 0.84, hasPedestal: false, hasTamperSeal: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['matte_serum_dropper_bottle', 'frosted_skincare_cream_jar', 'minimal_matcha_tin_canister', 'smart_hydration_tumbler'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apothecary_amber', 'botanical_emerald', 'cobalt_clinical'], 'apothecary_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const jarHeight = clamp(options.jarHeight, 0.62, 0.94, 0.76);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasTamperSeal = options.hasTamperSeal !== undefined ? Boolean(options.hasTamperSeal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, jarHeight, hasPedestal, hasTamperSeal, nightMode, scale: S });

    const PALETTES = {
        apothecary_amber: {
            glass: '#A44C12', punt: '#5E2607', cap: '#252932', metal: '#D4A24C',
            plinth: '#2A2F38', labelBg: '#F6EFE2', labelInk: '#241B15',
            capA: '#FFF3DC', capB: '#D96B27', glow: '#FF9E2C', title: 'VITA AMBER'
        },
        botanical_emerald: {
            glass: '#1E6B43', punt: '#0F3C24', cap: '#1D2924', metal: '#D4A24C',
            plinth: '#242D2A', labelBg: '#F3F4EA', labelInk: '#1A2820',
            capA: '#F5F2E4', capB: '#3B8C5A', glow: '#3FB950', title: 'HERB PURE'
        },
        cobalt_clinical: {
            glass: '#1E4C92', punt: '#0F2A56', cap: '#E8EEF5', metal: '#B8C4D0',
            plinth: '#252B36', labelBg: '#FFFFFF', labelInk: '#182438',
            capA: '#F4F8FC', capB: '#2F6FD6', glow: '#00E5FF', title: 'LAB D3+K2'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apothecary_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasPedestal ? 0.14 * S : 0;
    const jarBaseY = hasPedestal ? plinthH + 0.018 * S : 0;
    const bodyH = jarHeight * S;
    const rJar = 0.255 * S;
    const rNeck = 0.178 * S;
    const rCap = 0.204 * S;
    const rCapTop = 0.172 * S;
    const capH = 0.145 * S;

    const L = strictLayout({
        S,
        plinthW: 0.72 * S,
        plinthH,
        plinthD: 0.64 * S,
        jarBaseY,
        bodyH,
        rJar,
        rNeck,
        rCap,
        rCapTop,
        capH,
        shoulderBotY: bodyH * 0.68,
        neckBotY: bodyH * 0.85,
        neckTopY: bodyH,
        labelBotY: bodyH * 0.13,
        labelTopY: bodyH * 0.63,
        labelH: bodyH * 0.50,
        rLabel: rJar + 0.006 * S,
        rCapsule: 0.036 * S,
        capsuleHalfLen: 0.056 * S,
        rOrbit: rJar + 0.135 * S
    });

    const matAmberGlass = makeMat('mat_jar_amber_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.68, depthWrite: false, side: THREE.FrontSide,
        hdrClearcoat: 0.88, hdrClearcoatRoughness: 0.08
    });
    const matJarPunt = makeMat('mat_jar_glass_punt', 'primary_surface', {
        color: pal.punt, roughness: 0.16, metalness: 0.14, hdrClearcoat: 0.75
    });
    const matCap = makeMat('mat_jar_cap', 'secondary_trim', {
        color: pal.cap, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_jar_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_jar_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.86, metalness: 0.03, microKind: 'stone'
    });
    const matLabelPaper = makeMat('mat_jar_label_paper', 'cloth_accent', {
        color: pal.labelBg, roughness: 0.82, metalness: 0.02, microKind: 'cloth'
    });
    const matCapsuleA = makeMat('mat_capsule_shell_a', 'primary_surface', {
        color: pal.capA, roughness: 0.26, metalness: 0.04, hdrClearcoat: 0.62
    });
    const matCapsuleB = makeMat('mat_capsule_shell_b', 'cloth_accent', {
        color: pal.capB, roughness: 0.34, metalness: 0.04, hdrClearcoat: 0.50
    });
    const matGlow = makeMat('mat_jar_accent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apothecary_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_jar_amber_glass) matByName.mat_jar_amber_glass.color.set(p.glass);
        if (matByName.mat_jar_glass_punt) matByName.mat_jar_glass_punt.color.set(p.punt);
        if (matByName.mat_jar_cap) matByName.mat_jar_cap.color.set(p.cap);
        if (matByName.mat_jar_metal) matByName.mat_jar_metal.color.set(p.metal);
        if (matByName.mat_jar_plinth) matByName.mat_jar_plinth.color.set(p.plinth);
        if (matByName.mat_jar_label_paper) matByName.mat_jar_label_paper.color.set(p.labelBg);
        if (matByName.mat_capsule_shell_a) matByName.mat_capsule_shell_a.color.set(p.capA);
        if (matByName.mat_capsule_shell_b) matByName.mat_capsule_shell_b.color.set(p.capB);
        if (matByName.mat_jar_accent_glow) {
            matByName.mat_jar_accent_glow.color.set(g);
            setDayEmissive(matByName.mat_jar_accent_glow, g, 0.25);
            setNightEmissive(matByName.mat_jar_accent_glow, g, 1.45);
        }
    });

    const segBody = lodSeg(30, 18);
    const segSmall = lodSeg(14, 10);

    // Reusable half-capsule lathe geometry (watertight, zero CapsuleGeometry)
    const halfCapPts = [
        [0, 0],
        [L.rCapsule, 0],
        [L.rCapsule, L.capsuleHalfLen * 0.48],
        [L.rCapsule * 0.88, L.capsuleHalfLen * 0.76],
        [L.rCapsule * 0.56, L.capsuleHalfLen * 0.94],
        [0, L.capsuleHalfLen]
    ];
    const halfCapGeo = makeLatheProfile(halfCapPts, segSmall);

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const coaster = makeMesh(
            'showcase_coaster_pad',
            makeLatheProfile([
                [0, 0], [L.rJar + 0.042 * S, 0], [L.rJar + 0.042 * S, 0.016 * S],
                [L.rJar + 0.030 * S, 0.024 * S], [0, 0.024 * S]
            ], segBody),
            matMetal
        );
        coaster.position.set(0, L.plinthH - 0.004 * S, 0);
        animGroup.add(coaster);

        const footGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0.012 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.30 * S, 0.088 * S, 0.038 * S, 0.010 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_jar_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141923';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F6EFE2';
            ctx2d.font = 'bold 44px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText(`${pal.title} · 60 CAPS`, w * 0.5, h * 0.54, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('UV-SHIELD AMBER GLASS', w * 0.5, h * 0.80, w - 56);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.255 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Two loose showcase capsules resting asymmetrically on front-right plinth deck
        const looseSpecs = [
            { x: -0.25 * S, z: 0.20 * S, ry: 0.55 },
            { x: -0.18 * S, z: 0.245 * S, ry: -0.38 }
        ];
        for (const [idx, sp] of looseSpecs.entries()) {
            const cGroup = new THREE.Group();
            cGroup.name = `plinth_capsule_${idx + 1}`;
            const topHalf = makeMesh(`plinth_capsule_${idx + 1}_a`, halfCapGeo, matCapsuleA);
            const botHalf = makeMesh(`plinth_capsule_${idx + 1}_b`, halfCapGeo, matCapsuleB);
            botHalf.rotation.x = Math.PI;
            cGroup.add(topHalf, botHalf);
            cGroup.position.set(sp.x, L.plinthH + L.rCapsule * 0.84, sp.z);
            cGroup.rotation.set(Math.PI * 0.5, sp.ry, 0);
            animGroup.add(cGroup);
        }
    }

    // Thick solid optical punt at bottom of amber glass jar
    const puntMesh = makeMesh(
        'jar_glass_punt',
        makeLatheProfile([
            [0, 0], [L.rJar * 0.84, 0], [L.rJar * 0.96, 0.036 * S],
            [L.rJar * 0.92, 0.068 * S], [0, 0.056 * S]
        ], segBody),
        matJarPunt
    );
    puntMesh.position.set(0, L.jarBaseY, 0);
    animGroup.add(puntMesh);

    // Inner supplement pill cluster mounted under core_pivot (visible through amber glass)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.jarBaseY + L.bodyH * 0.34, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0.005 * S, bobHz: 0.6 }
    }));

    const pillCoords = [
        { x: 0.00, y: -0.14, z: 0.00, rx: 0.42, rz: 0.30 },
        { x: 0.11, y: -0.11, z: 0.07, rx: 1.12, rz: -0.45 },
        { x: -0.11, y: -0.12, z: 0.06, rx: 0.95, rz: 0.58 },
        { x: 0.02, y: -0.10, z: -0.12, rx: 1.25, rz: 0.20 },
        { x: -0.09, y: -0.02, z: -0.08, rx: 0.72, rz: -0.82 },
        { x: 0.10, y: 0.00, z: -0.06, rx: 1.35, rz: 0.42 },
        { x: 0.00, y: 0.04, z: 0.10, rx: 0.88, rz: -0.34 },
        { x: -0.04, y: 0.10, z: 0.01, rx: 1.18, rz: 0.65 }
    ];
    for (const [idx, pc] of pillCoords.entries()) {
        const pGroup = new THREE.Group();
        pGroup.name = `inner_capsule_${idx + 1}`;
        const hA = makeMesh(`inner_capsule_${idx + 1}_a`, halfCapGeo, matCapsuleA, false);
        const hB = makeMesh(`inner_capsule_${idx + 1}_b`, halfCapGeo, matCapsuleB, false);
        hB.rotation.x = Math.PI;
        pGroup.add(hA, hB);
        pGroup.position.set(pc.x * S, pc.y * S, pc.z * S);
        pGroup.rotation.set(pc.rx + (rand() - 0.5) * 0.14, rand() * Math.PI, pc.rz + (rand() - 0.5) * 0.14);
        corePivot.add(pGroup);
    }
    halfCapGeo.dispose();

    // Primary translucent amber glass apothecary jar silhouette
    const jarPts = [
        [0, 0],
        [L.rJar * 0.85, 0],
        [L.rJar * 0.96, 0.022 * S],
        [L.rJar, 0.055 * S],
        [L.rJar, L.shoulderBotY],
        [L.rJar * 0.94, L.bodyH * 0.74],
        [L.rJar * 0.82, L.bodyH * 0.80],
        [L.rNeck, L.neckBotY],
        [L.rNeck, L.neckTopY],
        [0, L.neckTopY]
    ];
    const jarGlass = markNamedPart(makeMesh('jar_amber_glass_body', makeLatheProfile(jarPts, segBody), matAmberGlass));
    jarGlass.position.set(0, L.jarBaseY, 0);
    animGroup.add(jarGlass);

    // Wrap-around matte cotton paper label band + brushed brass top/bottom pinstripe trims
    const labelSleeve = markNamedPart(makeMesh(
        'jar_label_sleeve',
        makeLatheProfile([
            [0, L.labelBotY],
            [L.rLabel, L.labelBotY],
            [L.rLabel, L.labelTopY],
            [0, L.labelTopY]
        ], segBody),
        matLabelPaper
    ));
    labelSleeve.position.set(0, L.jarBaseY, 0);
    animGroup.add(labelSleeve);

    const trimRingPts = [
        [L.rLabel - 0.004 * S, 0],
        [L.rLabel + 0.006 * S, 0],
        [L.rLabel + 0.006 * S, 0.014 * S],
        [L.rLabel - 0.004 * S, 0.014 * S]
    ];
    const trimRingGeo = makeLatheProfile(trimRingPts, segBody);
    const trimBot = makeMesh('jar_label_trim_bot', trimRingGeo, matMetal);
    trimBot.position.set(0, L.jarBaseY + L.labelBotY - 0.004 * S, 0);
    const trimTop = makeMesh('jar_label_trim_top', trimRingGeo, matMetal);
    trimTop.position.set(0, L.jarBaseY + L.labelTopY - 0.010 * S, 0);
    animGroup.add(trimBot, trimTop);
    trimRingGeo.dispose();

    // Front Hero Apothecary Label Decal (+Z conformed to cylindrical sleeve)
    const matFrontLabel = makeCanvasDecal('mat_jar_front_label', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.labelBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = pal.labelInk;
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(32, 32, w - 64, h - 64);
        ctx2d.fillStyle = pal.metal;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.24, 40, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.labelBg;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('Rx', w * 0.5, h * 0.275, 68);
        ctx2d.fillStyle = pal.labelInk;
        ctx2d.font = 'bold 50px sans-serif';
        ctx2d.fillText(pal.title, w * 0.5, h * 0.50, w - 96);
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillStyle = pal.capB;
        ctx2d.fillText('DAILY COMPLEX · 1000 MG', w * 0.5, h * 0.64, w - 96);
        ctx2d.fillStyle = pal.labelInk;
        ctx2d.fillRect(90, h * 0.72, w - 180, 4);
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('60 VEGAN CAPSULES · BATCH 04', w * 0.5, h * 0.83, w - 96);
    }, { width: 512, height: 512, roughness: 0.76, metalness: 0.04 });

    mountSurfaceDecal('jar_label_front_decal', labelSleeve, matFrontLabel, [L.rJar * 1.38, L.labelH * 0.84], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // Rear Supplement Facts Decal (-Z conformed for back_34 commercial inspection)
    const matRearLabel = makeCanvasDecal('mat_jar_rear_label', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.labelBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.labelInk;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = pal.labelInk;
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('SUPPLEMENT FACTS', 42, 78, w - 84);
        ctx2d.fillRect(42, 92, w - 84, 10);
        ctx2d.font = '26px sans-serif';
        const rows = [
            ['Vitamin D3', '50 mcg (250%)'],
            ['Vitamin K2', '120 mcg (100%)'],
            ['Magnesium', '200 mg (48%)'],
            ['Bio-Curcumin', '150 mg (*)']
        ];
        for (const [i, row] of rows.entries()) {
            const ry = 148 + i * 58;
            ctx2d.textAlign = 'left';
            ctx2d.fillText(row[0], 42, ry, 230);
            ctx2d.textAlign = 'right';
            ctx2d.fillText(row[1], w - 42, ry, 210);
            ctx2d.fillRect(42, ry + 14, w - 84, 3);
        }
        // Barcode block
        for (let b = 0; b < 28; b++) {
            const bw = (b % 3 === 0) ? 7 : 3;
            ctx2d.fillRect(72 + b * 13, 396, bw, 68);
        }
    }, { width: 512, height: 512, roughness: 0.78, metalness: 0.02 });

    mountSurfaceDecal('jar_label_rear_decal', labelSleeve, matRearLabel, [L.rJar * 1.24, L.labelH * 0.80], {
        face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // Shoulder metal collar & localized freshness LED indicator ring
    const neckCollar = makeMesh(
        'jar_neck_collar',
        makeLatheProfile([
            [L.rNeck - 0.005 * S, 0],
            [L.rNeck + 0.020 * S, 0],
            [L.rNeck + 0.020 * S, 0.024 * S],
            [L.rNeck + 0.012 * S, 0.036 * S],
            [L.rNeck - 0.005 * S, 0.036 * S]
        ], segBody),
        matMetal
    );
    neckCollar.position.set(0, L.jarBaseY + L.neckBotY - 0.008 * S, 0);
    animGroup.add(neckCollar);

    const ledRing = makeMesh(
        'jar_freshness_led_ring',
        makeLatheProfile([
            [L.rNeck + 0.012 * S, 0],
            [L.rNeck + 0.026 * S, 0.004 * S],
            [L.rNeck + 0.026 * S, 0.014 * S],
            [L.rNeck + 0.012 * S, 0.018 * S]
        ], segBody),
        matGlow,
        false
    );
    ledRing.position.set(0, L.jarBaseY + L.neckBotY + 0.024 * S, 0);
    animGroup.add(ledRing);

    // Articulated screw-on cap pivot (Zeroed rest pose)
    const capPivot = markNamedPart(mountPivotAtLocal('cap_pivot', animGroup, [0, L.jarBaseY + L.neckTopY - 0.025 * S, 0], {
        role: 'lid_twist', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const capBody = markNamedPart(makeMesh(
        'jar_screw_cap',
        makeLatheProfile([
            [0, 0],
            [L.rCap, 0],
            [L.rCap, L.capH * 0.78],
            [L.rCap * 0.94, L.capH * 0.93],
            [L.rCapTop, L.capH],
            [0, L.capH]
        ], segBody),
        matCap
    ));
    capPivot.add(capBody);

    const capTopBezel = makeMesh(
        'jar_cap_top_bezel',
        makeLatheProfile([
            [L.rCapTop * 0.80, 0],
            [L.rCapTop * 0.96, 0],
            [L.rCapTop * 0.96, 0.012 * S],
            [L.rCapTop * 0.84, 0.014 * S],
            [L.rCapTop * 0.80, 0.006 * S]
        ], segBody),
        matMetal
    );
    capTopBezel.position.set(0, L.capH - 0.002 * S, 0);
    capPivot.add(capTopBezel);

    // Tactile vertical grip ribs around cap perimeter
    const ribCount = 14;
    const ribGeo = makeRoundedBox(0.016 * S, L.capH * 0.68, 0.022 * S, 0.005 * S, 1, 2.3);
    for (let i = 0; i < ribCount; i++) {
        const ang = (i / ribCount) * Math.PI * 2;
        const rib = makeMesh(`cap_grip_rib_${i + 1}`, ribGeo, matCap);
        rib.position.set(Math.sin(ang) * (L.rCap - 0.002 * S), L.capH * 0.44, Math.cos(ang) * (L.rCap - 0.002 * S));
        rib.rotation.y = ang;
        capPivot.add(rib);
    }
    ribGeo.dispose();

    // Circular embossed medallion decal on top of cap (top_down hero detail)
    const matCapSeal = makeCanvasDecal('mat_jar_cap_seal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.cap;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.metal;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PURE', cx, cy + 8, w * 0.56);
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('LAB SEAL', cx, cy + 56, w * 0.56);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.45 });

    mountSurfaceDecal('jar_cap_top_seal', capBody, matCapSeal, [L.rCapTop * 1.56, L.rCapTop * 1.56], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0055 * S, parent: capPivot
    });

    // Optional Tamper-Evident Foil Band, Pull Tab & Floating Showcase Orbit Ring
    if (hasTamperSeal) {
        const sealBand = makeMesh(
            'jar_tamper_seal_band',
            makeLatheProfile([
                [L.rCap - 0.004 * S, 0],
                [L.rCap + 0.009 * S, 0],
                [L.rCap + 0.009 * S, 0.028 * S],
                [L.rCap - 0.004 * S, 0.028 * S]
            ], segBody),
            matMetal
        );
        sealBand.position.set(0, -0.024 * S, 0);
        capPivot.add(sealBand);

        // Asymmetric pull-tab flap on right-front (-X/+Z)
        const pullTab = makeMesh(
            'jar_tamper_pull_tab',
            makeRoundedBox(0.048 * S, 0.032 * S, 0.012 * S, 0.004 * S, 2, 2.4),
            matMetal
        );
        pullTab.position.set(-L.rCap * 0.78, -0.010 * S, L.rCap * 0.74);
        pullTab.rotation.y = -0.65;
        capPivot.add(pullTab);

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.jarBaseY + L.bodyH * 0.52, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.7 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.011 * S, 8, segBody);
        const orbitRing = makeMesh('showcase_orbit_ring', ringGeo, matMetal, false);
        orbitRing.rotation.set(0.32, 0, -0.18);
        orbitRing.userData.allowFloat = true;
        ringPivot.add(orbitRing);
        ringGeo.dispose();

        const nodeGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
        for (const sgn of [-1, 1]) {
            const orb = makeMesh(`showcase_orbit_node_${sgn > 0 ? 'l' : 'r'}`, nodeGeo, matGlow, false);
            orb.position.set(sgn * L.rOrbit * Math.cos(0.18), -sgn * L.rOrbit * Math.sin(0.18), 0);
            orb.userData.allowFloat = true;
            ringPivot.add(orb);
        }
        nodeGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.jarBaseY + L.neckTopY + L.capH + 0.14 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, { name: 'col_supplement_jar_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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
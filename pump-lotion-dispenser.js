// Asset: pump_lotion_dispenser | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial skincare apothecary pump dispenser with frosted glass, opaque lotion core, ribbed metal collar, and articulated prismatic pump head.

export const meta = {
    id: 'pump_lotion_dispenser',
    name: 'Pump Lotion Dispenser',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'ecommerce_product', 'pressable_pump'],
    sceneTags: ['skincare', 'lotion', 'dispenser', 'cosmetic', 'bottle', 'spa', 'ecommerce', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'botanical_amber', options: ['botanical_amber', 'nordic_frost', 'obsidian_spa'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bottleAspect: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        hasTray: { type: 'boolean', group: 'structure', default: true },
        hasLockClip: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Botanical Amber Spa',
            values: { colorway: 'botanical_amber', accentColor: '', bottleAspect: 1.0, hasTray: true, hasLockClip: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Nordic Travel',
            values: { colorway: 'nordic_frost', accentColor: '', bottleAspect: 0.85, hasTray: false, hasLockClip: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand Obsidian Salon',
            values: { colorway: 'obsidian_spa', accentColor: '', bottleAspect: 1.20, hasTray: true, hasLockClip: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Vanity Glow',
            values: { colorway: 'obsidian_spa', accentColor: '#00E5FF', bottleAspect: 1.05, hasTray: true, hasLockClip: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Slender Frost Counter',
            values: { colorway: 'nordic_frost', accentColor: '#FF9E2C', bottleAspect: 1.15, hasTray: false, hasLockClip: true, nightMode: false, scale: 1.02 }
        }
    },
    relatedAssets: ['skincare_serum_dropper', 'ceramic_soap_dish', 'essential_oil_diffuser', 'luxury_cream_jar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['botanical_amber', 'nordic_frost', 'obsidian_spa'], 'botanical_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bottleAspect = clamp(options.bottleAspect, 0.82, 1.22, 1.0);
    const hasTray = options.hasTray !== undefined ? Boolean(options.hasTray) : true;
    const hasLockClip = options.hasLockClip !== undefined ? Boolean(options.hasLockClip) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bottleAspect, hasTray, hasLockClip, nightMode, scale: S });

    const PALETTES = {
        botanical_amber: {
            glass: '#C9823A',
            lotion: '#F5E8D0',
            metal: '#D4A24C',
            label: '#F3ECE1',
            labelInk: '#2E261E',
            tray: '#D7CCC0',
            rubber: '#342E2A',
            pebble: '#8E867E',
            glow: '#FF9E2C'
        },
        nordic_frost: {
            glass: '#B8DCE6',
            lotion: '#F4F7FA',
            metal: '#BFC9D4',
            label: '#F7F9FC',
            labelInk: '#1F2D3A',
            tray: '#CFD7DF',
            rubber: '#323A42',
            pebble: '#9BA7B2',
            glow: '#00E5FF'
        },
        obsidian_spa: {
            glass: '#454D59',
            lotion: '#C8D9C5',
            metal: '#C88D5E',
            label: '#272C34',
            labelInk: '#F0E6D8',
            tray: '#252A33',
            rubber: '#1A1E24',
            pebble: '#5A636E',
            glow: '#5CE1E6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.botanical_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const trayFootH = 0.020 * S;
    const trayH = 0.072 * S;
    const trayWellH = 0.026 * S;
    const trayTopY = hasTray ? (trayFootH + trayH - 0.008 * S + trayWellH * 0.25) : 0;
    const bottleH = 0.66 * bottleAspect * S;
    const rBottle = (0.215 / Math.sqrt(bottleAspect)) * S;
    const rLotion = rBottle - 0.018 * S;
    const rLabelInner = rBottle + 0.002 * S;
    const rLabelOuter = rBottle + 0.008 * S;
    const rNeck = Math.min(rBottle * 0.44, 0.092 * S);
    const rCollar = rNeck + 0.020 * S;
    const collarH = 0.115 * S;
    const rStem = rNeck * 0.46;
    const stemExposeH = 0.082 * S;
    const rCap = rCollar * 0.86;
    const capH = 0.078 * S;

    const bottleBaseY = hasTray ? (trayTopY - 0.006 * S) : 0;
    const collarBaseY = bottleBaseY + bottleH - 0.014 * S;
    const pumpBaseY = collarBaseY + collarH;
    const pumpStroke = 0.044 * S;
    const spoutTipLocalY = stemExposeH + capH * 0.24;
    const spoutTipLocalZ = rCap * 2.65;
    const pumpTopY = pumpBaseY + stemExposeH + capH;

    const L = strictLayout({
        S,
        trayW: 0.84 * S,
        trayH,
        trayD: 0.56 * S,
        trayFootH,
        trayWellH,
        trayTopY,
        bottleBaseY,
        bottleH,
        rBottle,
        rLotion,
        rLabelInner,
        rLabelOuter,
        rNeck,
        rCollar,
        collarH,
        collarBaseY,
        pumpBaseY,
        rStem,
        stemExposeH,
        rCap,
        capH,
        pumpStroke,
        spoutTipLocalY,
        spoutTipLocalZ,
        pumpTopY,
        rPebble: 0.052 * S
    });

    const matGlass = makeMat('mat_dispenser_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.14,
        metalness: 0.10,
        transparent: true,
        opacity: 0.36,
        depthWrite: false,
        side: THREE.FrontSide,
        hdrClearcoat: 0.85,
        hdrClearcoatRoughness: 0.08
    });
    const matLotion = makeMat('mat_dispenser_lotion', 'primary_surface', {
        color: pal.lotion,
        roughness: 0.38,
        metalness: 0.02,
        hdrClearcoat: 0.48
    });
    const matMetal = makeMat('mat_dispenser_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92
    });
    const matLabel = makeMat('mat_dispenser_label', 'secondary_trim', {
        color: pal.label,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'cloth'
    });
    const matTray = makeMat('mat_dispenser_tray', 'stone_mineral', {
        color: pal.tray,
        roughness: 0.84,
        metalness: 0.03,
        microKind: 'stone'
    });
    const matRubber = makeMat('mat_dispenser_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matPebble = makeMat('mat_dispenser_pebble', 'stone_mineral', {
        color: pal.pebble,
        roughness: 0.62,
        metalness: 0.04,
        microKind: 'stone'
    });
    const matDipTube = makeMat('mat_dispenser_diptube', 'secondary_trim', {
        color: '#E8EEF2',
        roughness: 0.32,
        metalness: 0.06
    });
    const matGlow = makeMat('mat_dispenser_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.botanical_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dispenser_glass) matByName.mat_dispenser_glass.color.set(p.glass);
        if (matByName.mat_dispenser_lotion) matByName.mat_dispenser_lotion.color.set(p.lotion);
        if (matByName.mat_dispenser_metal) matByName.mat_dispenser_metal.color.set(p.metal);
        if (matByName.mat_dispenser_label) matByName.mat_dispenser_label.color.set(p.label);
        if (matByName.mat_dispenser_tray) matByName.mat_dispenser_tray.color.set(p.tray);
        if (matByName.mat_dispenser_rubber) matByName.mat_dispenser_rubber.color.set(p.rubber);
        if (matByName.mat_dispenser_pebble) matByName.mat_dispenser_pebble.color.set(p.pebble);
        if (matByName.mat_dispenser_glow) {
            matByName.mat_dispenser_glow.color.set(g);
            setDayEmissive(matByName.mat_dispenser_glow, g, 0.22);
            setNightEmissive(matByName.mat_dispenser_glow, g, 1.45);
        }
        if (matByName.mat_dispenser_plaque_decal) {
            setDayEmissive(matByName.mat_dispenser_plaque_decal, g, 0.20);
            setNightEmissive(matByName.mat_dispenser_plaque_decal, g, 1.25);
        }
    });

    if (hasTray) {
        const trayBase = markNamedPart(makeMesh(
            'vanity_tray_base',
            makeRoundedBox(L.trayW, L.trayH, L.trayD, 0.028 * S, 3, 2.6),
            matTray
        ));
        trayBase.position.set(0, L.trayFootH + L.trayH * 0.5 - 0.008 * S, 0);
        animGroup.add(trayBase);

        const trayWell = makeMesh(
            'vanity_tray_well',
            makeRecessedPanel(L.trayW * 0.88, L.trayWellH, L.trayD * 0.84, 0.034 * S, 0.016 * S, 0.006 * S, { upAxis: '+y' }),
            matTray
        );
        trayWell.position.set(0, L.trayFootH + L.trayH - 0.010 * S, 0);
        animGroup.add(trayWell);

        const footGeo = makeRoundedBox(0.088 * S, L.trayFootH, 0.088 * S, 0.012 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`vanity_tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * (L.trayW * 0.39), L.trayFootH * 0.5, sz * (L.trayD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'vanity_plaque_bezel',
            makeRoundedBox(0.28 * S, 0.052 * S, 0.026 * S, 0.008 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, trayBase, '+z', 0.008 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_dispenser_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181C22';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F5EFE6';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('BOTANICA · 500 ML', w * 0.5, h * 0.52, w - 64);
        }, {
            width: 512, height: 112,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
            nightUseAccent: true
        });
        mountSurfaceDecal('vanity_plaque_face', plaqueHousing, matPlaque, [0.24 * S, 0.038 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const pebble = markNamedPart(makeMesh(
            'vanity_accent_pebble',
            makeSmoothBlob(L.rPebble, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.2, scaleX: 1.15, scaleY: 0.62, scaleZ: 0.92, seed: 17 }),
            matPebble
        ));
        pebble.position.set(L.rBottle + 0.095 * S, L.trayTopY + L.rPebble * 0.45, 0.06 * S);
        pebble.rotation.y = 0.42;
        animGroup.add(pebble);
    }

    const basePadGeo = makeLatheProfile([
        [0, 0],
        [L.rBottle * 0.92, 0],
        [L.rBottle * 0.96, 0.008 * S],
        [L.rBottle * 0.94, 0.022 * S],
        [0, 0.022 * S]
    ], 24);
    const basePad = markNamedPart(makeMesh('bottle_base_pad', basePadGeo, matRubber));
    basePad.position.set(0, L.bottleBaseY, 0);
    animGroup.add(basePad);

    const glowRingGeo = new THREE.TorusGeometry(L.rBottle * 0.955, 0.0085 * S, 8, 28);
    const glowRing = markNamedPart(makeMesh('bottle_heel_glow_ring', glowRingGeo, matGlow, false));
    glowRing.rotation.x = Math.PI * 0.5;
    glowRing.position.set(0, L.bottleBaseY + 0.022 * S, 0);
    animGroup.add(glowRing);
    glowRingGeo.dispose();

    const bottleProfile = [
        [0, 0.014 * S],
        [L.rBottle * 0.88, 0.014 * S],
        [L.rBottle * 0.98, 0.036 * S],
        [L.rBottle, 0.085 * S],
        [L.rBottle, L.bottleH * 0.72],
        [L.rBottle * 0.97, L.bottleH * 0.80],
        [L.rBottle * 0.82, L.bottleH * 0.88],
        [L.rNeck * 1.16, L.bottleH * 0.94],
        [L.rNeck, L.bottleH * 0.97],
        [L.rNeck, L.bottleH + 0.022 * S],
        [0, L.bottleH + 0.022 * S]
    ];
    const bottleGlass = markNamedPart(makeMesh('bottle_glass_shell', makeLatheProfile(bottleProfile, 28), matGlass));
    bottleGlass.position.set(0, L.bottleBaseY, 0);
    animGroup.add(bottleGlass);

    const lotionTopY = L.bottleH * 0.76;
    const lotionProfile = [
        [0, 0.034 * S],
        [L.rLotion * 0.90, 0.034 * S],
        [L.rLotion, 0.068 * S],
        [L.rLotion, lotionTopY - 0.018 * S],
        [L.rLotion * 0.96, lotionTopY],
        [L.rLotion * 0.55, lotionTopY - 0.006 * S],
        [0, lotionTopY - 0.004 * S]
    ];
    const lotionCore = markNamedPart(makeMesh('bottle_lotion_core', makeLatheProfile(lotionProfile, 24), matLotion));
    lotionCore.position.set(0, L.bottleBaseY, 0);
    animGroup.add(lotionCore);

    const dipTubeGeo = makeTaperedTube([
        [0, L.collarBaseY + 0.025 * S, 0],
        [0, L.bottleBaseY + L.bottleH * 0.58, -0.008 * S],
        [0.015 * S, L.bottleBaseY + L.bottleH * 0.28, -L.rLotion * 0.32],
        [0.032 * S, L.bottleBaseY + 0.048 * S, -L.rLotion * 0.68]
    ], 0.010 * S, 14, 8);
    const dipTube = makeMesh('bottle_dip_tube', dipTubeGeo, matDipTube, false);
    animGroup.add(dipTube);

    const labelBotY = L.bottleBaseY + L.bottleH * 0.16;
    const labelTopY = L.bottleBaseY + L.bottleH * 0.68;
    const labelH = labelTopY - labelBotY;
    const labelProfile = [
        [L.rLabelInner, 0],
        [L.rLabelOuter, 0.004 * S],
        [L.rLabelOuter, labelH - 0.004 * S],
        [L.rLabelInner, labelH],
        [L.rLabelInner, 0]
    ];
    const labelSleeve = markNamedPart(makeMesh('bottle_label_sleeve', makeLatheProfile(labelProfile, 28), matLabel));
    labelSleeve.position.set(0, labelBotY, 0);
    animGroup.add(labelSleeve);

    const foilGeo = new THREE.TorusGeometry(L.rLabelOuter + 0.002 * S, 0.0045 * S, 8, 28);
    const labelTrimBot = makeMesh('bottle_label_trim_bot', foilGeo, matMetal);
    labelTrimBot.rotation.x = Math.PI * 0.5;
    labelTrimBot.position.set(0, labelBotY + 0.004 * S, 0);
    const labelTrimTop = makeMesh('bottle_label_trim_top', foilGeo, matMetal);
    labelTrimTop.rotation.x = Math.PI * 0.5;
    labelTrimTop.position.set(0, labelTopY - 0.004 * S, 0);
    animGroup.add(labelTrimBot, labelTrimTop);
    foilGeo.dispose();

    const matFrontLabel = makeCanvasDecal('mat_dispenser_front_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.label;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(22, 22, w - 44, h - 44);
        ctx2d.strokeStyle = pal.labelInk;
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(36, 36, w - 72, h - 72);

        ctx2d.fillStyle = pal.metal;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.24, 34, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.label;
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5, h * 0.24, 12, 22, 0.25, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.fillStyle = pal.labelInk;
        ctx2d.font = 'bold 52px serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BOTANICA', w * 0.5, h * 0.45, w - 108);

        ctx2d.font = '600 28px sans-serif';
        ctx2d.fillText('HYDRATING LOTION', w * 0.5, h * 0.56, w - 112);

        ctx2d.fillStyle = pal.metal;
        ctx2d.fillRect(w * 0.26, h * 0.63, w * 0.48, 4);

        ctx2d.fillStyle = pal.labelInk;
        ctx2d.font = '24px sans-serif';
        ctx2d.fillText('SHEA · CERAMIDE · OAT', w * 0.5, h * 0.74, w - 116);
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('500 mL / 16.9 fl oz', w * 0.5, h * 0.86, w - 116);
    }, { width: 512, height: 512, roughness: 0.84, metalness: 0.04 });

    const decalW = L.rLabelOuter * 1.48;
    const decalH = labelH * 0.84;
    mountSurfaceDecal('bottle_label_front_decal', labelSleeve, matFrontLabel, [decalW, decalH], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const matRearLabel = makeCanvasDecal('mat_dispenser_rear_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.label;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);

        ctx2d.fillStyle = pal.labelInk;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('DIRECTIONS & CARE', 54, 96, w - 108);
        ctx2d.font = '22px sans-serif';
        ctx2d.fillText('Apply generously to clean skin', 54, 146, w - 108);
        ctx2d.fillText('morning and evening. Twist', 54, 182, w - 108);
        ctx2d.fillText('nozzle counter-clockwise to unlock.', 54, 218, w - 108);

        ctx2d.fillStyle = pal.metal;
        ctx2d.fillRect(54, 252, w - 108, 4);

        ctx2d.fillStyle = pal.labelInk;
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('INGREDIENTS', 54, 294, w - 108);
        ctx2d.font = '20px sans-serif';
        ctx2d.fillText('Aqua, Glycerin, Butyrospermum Parkii,', 54, 330, w - 108);
        ctx2d.fillText('Ceramide NP, Avena Sativa Extract.', 54, 360, w - 108);

        for (let i = 0; i < 24; i++) {
            const bw = (i % 3 === 0) ? 7 : 3;
            ctx2d.fillRect(72 + i * 15, 396, bw, 58);
        }
    }, { width: 512, height: 512, roughness: 0.86, metalness: 0.02 });

    mountSurfaceDecal('bottle_label_rear_decal', labelSleeve, matRearLabel, [decalW * 0.92, decalH * 0.88], {
        face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const neckRingGeo = makeLatheProfile([
        [0, 0],
        [L.rNeck * 1.14, 0],
        [L.rNeck * 1.18, 0.012 * S],
        [L.rNeck * 1.12, 0.024 * S],
        [0, 0.024 * S]
    ], 20);
    const neckRing = makeMesh('bottle_neck_ring', neckRingGeo, matMetal);
    neckRing.position.set(0, L.collarBaseY - 0.010 * S, 0);
    animGroup.add(neckRing);

    const collarProfile = [
        [0, 0],
        [L.rCollar * 0.96, 0],
        [L.rCollar, 0.010 * S],
        [L.rCollar, L.collarH - 0.014 * S],
        [L.rCollar * 0.90, L.collarH],
        [L.rStem * 1.38, L.collarH],
        [L.rStem * 1.38, L.collarH + 0.012 * S],
        [0, L.collarH + 0.012 * S]
    ];
    const collarBody = markNamedPart(makeMesh('collar_main_body', bakeConvexEdgeHighlight(makeLatheProfile(collarProfile, 24)), matMetal));
    collarBody.position.set(0, L.collarBaseY, 0);
    animGroup.add(collarBody);

    const fluteGeo = makeRoundedBox(0.011 * S, L.collarH * 0.72, 0.012 * S, 0.0035 * S, 2, 2.4);
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const flute = makeMesh(`collar_flute_${i}`, fluteGeo, matMetal);
        flute.position.set(
            Math.sin(ang) * (L.rCollar - 0.001 * S),
            L.collarBaseY + L.collarH * 0.48,
            Math.cos(ang) * (L.rCollar - 0.001 * S)
        );
        flute.rotation.y = ang;
        animGroup.add(flute);
    }
    fluteGeo.dispose();

    const bezelGeo = makeLatheProfile([
        [0, 0],
        [L.rCollar * 0.78, 0],
        [L.rCollar * 0.72, 0.016 * S],
        [L.rStem * 1.42, 0.022 * S],
        [0, 0.022 * S]
    ], 20);
    const collarBezel = makeMesh('collar_top_bezel', bezelGeo, matMetal);
    collarBezel.position.set(0, L.pumpBaseY - 0.004 * S, 0);
    animGroup.add(collarBezel);

    if (hasLockClip) {
        const clipGeo = new THREE.TorusGeometry(L.rStem * 1.32, 0.011 * S, 8, 18, Math.PI * 1.55);
        const lockClip = markNamedPart(makeMesh('lock_clip_c_ring', clipGeo, matRubber));
        lockClip.rotation.set(Math.PI * 0.5, 0, Math.PI * 0.72);
        lockClip.position.set(0, L.pumpBaseY + L.stemExposeH * 0.42, 0);
        animGroup.add(lockClip);
        clipGeo.dispose();

        const clipTab = makeMesh('lock_clip_tab', makeRoundedBox(0.028 * S, 0.020 * S, 0.044 * S, 0.006 * S, 2, 2.4), matRubber);
        clipTab.position.set(0, L.pumpBaseY + L.stemExposeH * 0.42, -L.rStem * 1.65);
        animGroup.add(clipTab);

        const clipBead = makeMesh('lock_clip_bead', makeRoundedBox(0.016 * S, 0.014 * S, 0.012 * S, 0.004 * S, 2, 2.4), matMetal);
        clipBead.position.set(0, L.pumpBaseY + L.stemExposeH * 0.42, -L.rStem * 2.02);
        animGroup.add(clipBead);
    }

    const pumpPivot = markNamedPart(mountPivotAtLocal('pump_head_pivot', animGroup, [0, L.pumpBaseY, 0], {
        role: 'pump_press',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-L.pumpStroke, 0] },
        defaultOpenRatio: 0
    }));
    const pumpOffset = makeOffsetGroup(pumpPivot, 'pump_head_offset', [0, 0, 0], [0, 0, 0]);

    const stemGeo = makeLatheProfile([
        [0, -0.055 * S],
        [L.rStem, -0.055 * S],
        [L.rStem, L.stemExposeH + 0.010 * S],
        [0, L.stemExposeH + 0.010 * S]
    ], 18);
    const pumpStem = markNamedPart(makeMesh('pump_stem', stemGeo, matMetal));
    pumpOffset.add(pumpStem);

    const capProfile = [
        [0, L.stemExposeH - 0.010 * S],
        [L.rCap * 0.88, L.stemExposeH - 0.010 * S],
        [L.rCap, L.stemExposeH + 0.006 * S],
        [L.rCap * 0.98, L.stemExposeH + L.capH - 0.014 * S],
        [L.rCap * 0.84, L.stemExposeH + L.capH],
        [L.rCap * 0.45, L.stemExposeH + L.capH - 0.008 * S],
        [0, L.stemExposeH + L.capH - 0.011 * S]
    ];
    const pumpCap = markNamedPart(makeMesh('pump_cap_body', bakeConvexEdgeHighlight(makeLatheProfile(capProfile, 24)), matMetal));
    pumpOffset.add(pumpCap);

    const ridgeGeo = makeRoundedBox(L.rCap * 0.62, 0.006 * S, 0.008 * S, 0.002 * S, 2, 2.4);
    for (let i = -1; i <= 1; i++) {
        const ridge = makeMesh(`pump_cap_grip_${i + 1}`, ridgeGeo, matRubber);
        ridge.position.set(0, L.stemExposeH + L.capH - 0.006 * S, i * 0.018 * S);
        pumpOffset.add(ridge);
    }
    ridgeGeo.dispose();

    const spoutGeo = makeTaperedTube([
        [0, L.stemExposeH + L.capH * 0.50, 0],
        [0, L.stemExposeH + L.capH * 0.56, L.rCap * 1.05],
        [0, L.stemExposeH + L.capH * 0.48, L.rCap * 2.02],
        [0, L.spoutTipLocalY, L.spoutTipLocalZ]
    ], [0.024 * S, 0.021 * S, 0.018 * S, 0.015 * S], 18, 12, { profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0] });
    const pumpSpout = markNamedPart(makeMesh('pump_spout_tube', spoutGeo, matMetal));
    pumpOffset.add(pumpSpout);

    const nozzleTipGeo = makeLatheProfile([
        [0, -0.006 * S],
        [0.018 * S, -0.006 * S],
        [0.019 * S, 0.008 * S],
        [0.014 * S, 0.014 * S],
        [0, 0.014 * S]
    ], 16);
    const nozzleTip = makeMesh('pump_nozzle_tip', nozzleTipGeo, matMetal);
    nozzleTip.position.set(0, L.spoutTipLocalY, L.spoutTipLocalZ);
    nozzleTip.rotation.x = Math.PI * 0.5 + 0.44;
    pumpOffset.add(nozzleTip);

    const boreGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.008 * S, 12);
    const nozzleBore = makeMesh('pump_nozzle_bore', boreGeo, matRubber, false);
    nozzleBore.position.set(0, L.spoutTipLocalY - 0.005 * S, L.spoutTipLocalZ + 0.011 * S);
    nozzleBore.rotation.x = Math.PI * 0.5 + 0.44;
    pumpOffset.add(nozzleBore);
    boreGeo.dispose();

    addSocket('label_anchor', animGroup, [0, L.pumpTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('nozzle_fx', pumpOffset, [0, L.spoutTipLocalY - 0.008 * S, L.spoutTipLocalZ + 0.016 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_impact'] });

    addAutoCollider(animGroup, { name: 'col_dispenser_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(pumpPivot, { name: 'col_dispenser_pump', type: 'box', parentNode: pumpPivot, layer: 'mechanism' });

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
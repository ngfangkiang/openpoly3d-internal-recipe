// Asset: lotion_pump | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Botanical skincare lotion pump dispenser with frosted glass shell, internal dip tube,
// prismatic pressable pump actuator, safety lock clip, and optional travertine showcase plinth.

export const meta = {
    id: 'lotion_pump',
    name: 'Botanical Skincare Lotion Pump',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'ecommerce_product', 'pump_dispenser'],
    sceneTags: ['skincare', 'lotion', 'pump', 'cosmetic', 'bottle', 'ecommerce', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'botanical_sage', options: ['botanical_sage', 'amber_apothecary', 'porcelain_rose'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bottleHeight: { type: 'number', group: 'proportion', default: 0.66, min: 0.54, max: 0.78, step: 0.04 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasSafetyClip: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Botanical Sage Hero',
            values: { colorway: 'botanical_sage', accentColor: '', bottleHeight: 0.66, hasPedestal: true, hasSafetyClip: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Travel Size Minimal',
            values: { colorway: 'porcelain_rose', accentColor: '', bottleHeight: 0.54, hasPedestal: false, hasSafetyClip: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Salon Apothecary Grand',
            values: { colorway: 'amber_apothecary', accentColor: '', bottleHeight: 0.78, hasPedestal: true, hasSafetyClip: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Boutique Night Display',
            values: { colorway: 'amber_apothecary', accentColor: '#FF9E2C', bottleHeight: 0.66, hasPedestal: true, hasSafetyClip: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Porcelain Rose Counter',
            values: { colorway: 'porcelain_rose', accentColor: '#00E5FF', bottleHeight: 0.58, hasPedestal: true, hasSafetyClip: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['serum_dropper_bottle', 'face_cream_jar', 'perfume_atomizer', 'spa_soap_dish'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['botanical_sage', 'amber_apothecary', 'porcelain_rose'], 'botanical_sage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bottleHeight = clamp(options.bottleHeight, 0.54, 0.78, 0.66);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasSafetyClip = options.hasSafetyClip !== undefined ? Boolean(options.hasSafetyClip) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bottleHeight, hasPedestal, hasSafetyClip, nightMode, scale: S });

    const PALETTES = {
        botanical_sage: {
            glass: '#CFE3D6',
            cream: '#F5EFE2',
            metal: '#D4A24C',
            pump: '#2E3A36',
            plinth: '#DDD6C8',
            pad: '#2B3130',
            labelBg: '#F9F5EB',
            labelInk: '#25362E',
            labelAccent: '#4E8264',
            glow: '#FF9E2C'
        },
        amber_apothecary: {
            glass: '#B86E2E',
            cream: '#F2E3C6',
            metal: '#C79646',
            pump: '#24201E',
            plinth: '#35312E',
            pad: '#1E1C1B',
            labelBg: '#F4ECDD',
            labelInk: '#2C2119',
            labelAccent: '#9A5724',
            glow: '#FF9E2C'
        },
        porcelain_rose: {
            glass: '#F0D6DC',
            cream: '#FFF6F0',
            metal: '#D9A79C',
            pump: '#4A3A3E',
            plinth: '#EAE3DF',
            pad: '#3B3236',
            labelBg: '#FFFBF8',
            labelInk: '#3D2B30',
            labelAccent: '#C96F82',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.botanical_sage;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthHVal = hasPedestal ? 0.14 * S : 0;
    const padHVal = hasPedestal ? 0.016 * S : 0;
    const bottleBaseYVal = hasPedestal ? (plinthHVal + padHVal - 0.006 * S) : 0;
    const bottleHVal = bottleHeight * S;
    const collarBaseYVal = bottleBaseYVal + bottleHVal + 0.004 * S;
    const collarHVal = 0.092 * S;
    const collarTopYVal = collarBaseYVal + collarHVal;
    const pumpPivotYVal = collarTopYVal + 0.012 * S;
    const stemHVal = 0.068 * S;
    const crownHVal = 0.088 * S;
    const rCrownVal = 0.076 * S;

    const L = strictLayout({
        S,
        plinthW: 0.66 * S,
        plinthH: plinthHVal,
        plinthD: 0.54 * S,
        padH: padHVal,
        rPad: 0.235 * S,
        bottleBaseY: bottleBaseYVal,
        bottleH: bottleHVal,
        rBody: 0.205 * S,
        rNeck: 0.072 * S,
        rCollar: 0.088 * S,
        collarBaseY: collarBaseYVal,
        collarH: collarHVal,
        collarTopY: collarTopYVal,
        pumpPivotY: pumpPivotYVal,
        rStem: 0.030 * S,
        stemH: stemHVal,
        rCrown: rCrownVal,
        crownH: crownHVal,
        spoutTipLocalY: stemHVal + 0.006 * S,
        spoutTipLocalZ: rCrownVal + 0.195 * S,
        totalTopY: pumpPivotYVal + stemHVal + crownHVal
    });

    const matGlass = makeMat('mat_bottle_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.12,
        metalness: 0.08,
        transparent: true,
        opacity: 0.58,
        depthWrite: false,
        side: THREE.FrontSide,
        hdrClearcoat: 0.90,
        hdrClearcoatRoughness: 0.08
    });
    const matCream = makeMat('mat_lotion_core', 'primary_surface', {
        color: pal.cream,
        roughness: 0.34,
        metalness: 0.02,
        hdrClearcoat: 0.45,
        hdrClearcoatRoughness: 0.20
    });
    const matMetal = makeMat('mat_pump_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matPump = makeMat('mat_pump_head', 'secondary_trim', {
        color: pal.pump,
        roughness: 0.48,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matDipTube = makeMat('mat_dip_tube', 'secondary_trim', {
        color: '#EDF2F4',
        roughness: 0.38,
        metalness: 0.04
    });
    const matOrifice = makeMat('mat_nozzle_bore', 'secondary_trim', {
        color: '#171A1E',
        roughness: 0.82,
        metalness: 0.04
    });
    const matPlinth = makeMat('mat_plinth_base', 'stone_mineral', {
        color: pal.plinth,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'stone'
    });
    const matPad = makeMat('mat_plinth_pad', 'cloth_accent', {
        color: pal.pad,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matLed = makeMat('mat_led_accent', 'emissive_core', {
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
        const p = PALETTES[applied.colorway] || PALETTES.botanical_sage;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bottle_glass) matByName.mat_bottle_glass.color.set(p.glass);
        if (matByName.mat_lotion_core) matByName.mat_lotion_core.color.set(p.cream);
        if (matByName.mat_pump_metal) matByName.mat_pump_metal.color.set(p.metal);
        if (matByName.mat_pump_head) matByName.mat_pump_head.color.set(p.pump);
        if (matByName.mat_plinth_base) matByName.mat_plinth_base.color.set(p.plinth);
        if (matByName.mat_plinth_pad) matByName.mat_plinth_pad.color.set(p.pad);
        if (matByName.mat_led_accent) {
            matByName.mat_led_accent.color.set(g);
            setDayEmissive(matByName.mat_led_accent, g, 0.22);
            setNightEmissive(matByName.mat_led_accent, g, 1.45);
        }
    });

    const latheSeg = lodSeg(28, 16);
    const tubeRadSeg = lodSeg(12, 8);
    let plinthBaseMesh = null;

    if (hasPedestal) {
        plinthBaseMesh = markNamedPart(makeMesh(
            'lotion_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinthBaseMesh.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinthBaseMesh);

        const plinthTier = makeMesh(
            'lotion_plinth_tier',
            makeRoundedBox(L.plinthW - 0.045 * S, 0.022 * S, L.plinthD - 0.045 * S, 0.010 * S, 2, roleProfile.smoothness),
            matMetal
        );
        plinthTier.position.set(0, L.plinthH + 0.004 * S, 0);
        animGroup.add(plinthTier);

        const ledStrip = makeMesh(
            'lotion_plinth_led_ring',
            makeRoundedBox(L.plinthW - 0.064 * S, 0.010 * S, L.plinthD - 0.064 * S, 0.005 * S, 2, 2.4),
            matLed,
            false
        );
        ledStrip.position.set(0, L.plinthH - 0.008 * S, 0);
        animGroup.add(ledStrip);

        const padPts = [
            [0, 0],
            [L.rPad * 0.98, 0],
            [L.rPad, L.padH * 0.35],
            [L.rPad * 0.96, L.padH],
            [0, L.padH]
        ];
        const plinthPad = markNamedPart(makeMesh('lotion_plinth_pad', makeLatheProfile(padPts, latheSeg), matPad));
        plinthPad.position.set(0, L.plinthH + 0.006 * S, 0);
        animGroup.add(plinthPad);

        const footGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`lotion_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0.012 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh(
            'lotion_plaque_bezel',
            makeRoundedBox(0.30 * S, 0.084 * S, 0.036 * S, 0.010 * S, 2, roleProfile.smoothness),
            matMetal
        ));
        mountOnBounds(plaqueBezel, plinthBaseMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_lotion_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181C20';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.metal;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F7F3EA';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BOTANICAL LOTION', w * 0.5, h * 0.48, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 22px sans-serif';
            ctx2d.fillText('300 ML · STUDIO EDITION', w * 0.5, h * 0.78, w - 56);
        }, {
            width: 512,
            height: 160,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.15,
            nightUseAccent: true
        });
        mountSurfaceDecal('lotion_plaque_face', plaqueBezel, matPlaque, [0.255 * S, 0.062 * S], {
            face: '+z',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });

        const rearBadge = makeMesh(
            'lotion_plinth_rear_badge',
            makeRoundedBox(0.22 * S, 0.056 * S, 0.022 * S, 0.008 * S, 2, roleProfile.smoothness),
            matMetal
        );
        mountOnBounds(rearBadge, plinthBaseMesh, '-z', 0.008 * S, [0, 0, 0], animGroup);
    }

    const puntPts = [
        [0, 0],
        [L.rBody * 0.82, 0],
        [L.rBody * 0.94, 0.012 * S],
        [L.rBody * 0.97, 0.030 * S],
        [L.rBody * 0.92, 0.044 * S],
        [0, 0.044 * S]
    ];
    const basePunt = makeMesh('lotion_base_punt', makeLatheProfile(puntPts, latheSeg), matCream);
    basePunt.position.set(0, L.bottleBaseY, 0);
    animGroup.add(basePunt);

    const rCream = L.rBody - 0.016 * S;
    const creamTopY = L.bottleH * 0.79;
    const creamPts = [
        [0, 0.036 * S],
        [rCream * 0.92, 0.036 * S],
        [rCream, 0.062 * S],
        [rCream, creamTopY - 0.022 * S],
        [rCream * 0.96, creamTopY],
        [rCream * 0.52, creamTopY - 0.006 * S],
        [0, creamTopY - 0.008 * S]
    ];
    const innerCream = markNamedPart(makeMesh('lotion_inner_cream', makeLatheProfile(creamPts, latheSeg), matCream));
    innerCream.position.set(0, L.bottleBaseY, 0);
    animGroup.add(innerCream);

    const dipPts = [
        [0, L.bottleBaseY + L.bottleH + 0.025 * S, 0],
        [0.008 * S, L.bottleBaseY + L.bottleH * 0.68, -0.006 * S],
        [L.rBody * 0.24, L.bottleBaseY + L.bottleH * 0.34, -L.rBody * 0.12],
        [L.rBody * 0.46, L.bottleBaseY + 0.048 * S, -L.rBody * 0.24]
    ];
    const dipTube = makeMesh('lotion_dip_tube', makeTaperedTube(dipPts, 0.012 * S, 16, tubeRadSeg, { capEnds: true }), matDipTube);
    animGroup.add(dipTube);

    const dipFoot = makeMesh('lotion_dip_tube_foot', new THREE.SphereGeometry(0.015 * S, 8, 6), matMetal);
    dipFoot.position.set(L.rBody * 0.46, L.bottleBaseY + 0.048 * S, -L.rBody * 0.24);
    animGroup.add(dipFoot);

    const bottlePts = [
        [0, 0],
        [L.rBody * 0.80, 0],
        [L.rBody * 0.93, 0.014 * S],
        [L.rBody * 0.99, 0.038 * S],
        [L.rBody, 0.072 * S],
        [L.rBody, L.bottleH * 0.72],
        [L.rBody * 0.96, L.bottleH * 0.80],
        [L.rBody * 0.83, L.bottleH * 0.88],
        [L.rBody * 0.58, L.bottleH * 0.945],
        [L.rNeck * 1.10, L.bottleH * 0.978],
        [L.rNeck, L.bottleH],
        [L.rNeck, L.bottleH + 0.030 * S],
        [0, L.bottleH + 0.030 * S]
    ];
    const bottleShell = markNamedPart(makeMesh('lotion_bottle_shell', makeLatheProfile(bottlePts, latheSeg), matGlass));
    bottleShell.position.set(0, L.bottleBaseY, 0);
    animGroup.add(bottleShell);

    const baseBandPts = [
        [0, 0],
        [L.rBody + 0.005 * S, 0],
        [L.rBody + 0.008 * S, 0.012 * S],
        [L.rBody + 0.005 * S, 0.024 * S],
        [0, 0.024 * S]
    ];
    const baseBand = makeMesh('lotion_base_band', makeLatheProfile(baseBandPts, latheSeg), matMetal);
    baseBand.position.set(0, L.bottleBaseY + 0.046 * S, 0);
    animGroup.add(baseBand);

    const shoulderRingPts = [
        [0, 0],
        [L.rNeck * 1.32, 0],
        [L.rNeck * 1.35, 0.011 * S],
        [L.rNeck * 1.18, 0.022 * S],
        [0, 0.022 * S]
    ];
    const shoulderRing = makeMesh('lotion_shoulder_ring', makeLatheProfile(shoulderRingPts, latheSeg), matMetal);
    shoulderRing.position.set(0, L.bottleBaseY + L.bottleH - 0.010 * S, 0);
    animGroup.add(shoulderRing);

    const matFrontLabel = makeCanvasDecal('mat_lotion_front_label', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.labelBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.labelAccent;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(34, 34, w - 68, h - 68);

        ctx2d.fillStyle = pal.labelAccent;
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5, h * 0.24, 34, 62, -0.35, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.54, h * 0.27, 26, 48, 0.45, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.fillStyle = pal.labelInk;
        ctx2d.textAlign = 'center';
        ctx2d.font = 'bold 48px sans-serif';
        ctx2d.fillText('VERDANT', w * 0.5, h * 0.49, w - 90);
        ctx2d.font = '600 26px sans-serif';
        ctx2d.fillStyle = pal.labelAccent;
        ctx2d.fillText('HYDRATING BODY LOTION', w * 0.5, h * 0.58, w - 90);

        ctx2d.fillStyle = pal.metal;
        ctx2d.fillRect(w * 0.28, h * 0.64, w * 0.44, 4);

        ctx2d.fillStyle = pal.labelInk;
        ctx2d.font = '500 22px sans-serif';
        ctx2d.fillText('COLD-PRESSED BOTANICALS', w * 0.5, h * 0.73, w - 96);
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('300 ml / 10.1 fl oz', w * 0.5, h * 0.84, w - 96);
    }, { width: 512, height: 512, roughness: 0.58, metalness: 0.04 });

    mountSurfaceDecal('lotion_front_label', bottleShell, matFrontLabel, [L.rBody * 1.32, L.bottleH * 0.48], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        offsetUV: [0, -L.bottleH * 0.06],
        conformToSurface: 'auto',
        conformSegX: 12,
        conformSegY: 4,
        parent: animGroup
    });

    const matRearLabel = makeCanvasDecal('mat_lotion_rear_label', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.labelBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.labelAccent;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(22, 22, w - 44, h - 44);
        ctx2d.fillStyle = pal.labelInk;
        ctx2d.textAlign = 'left';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('DIRECTIONS & INGREDIENTS', 52, 90, w - 104);
        ctx2d.fillStyle = pal.labelAccent;
        ctx2d.fillRect(52, 108, w - 104, 4);
        ctx2d.fillStyle = pal.labelInk;
        ctx2d.font = '500 20px sans-serif';
        ctx2d.fillText('Dispense 1-2 pumps onto clean skin.', 52, 152, w - 104);
        ctx2d.fillText('Aqua, Squalane, Shea Butter, Aloe,', 52, 190, w - 104);
        ctx2d.fillText('Ceramide NP, Vitamin E, Green Tea.', 52, 224, w - 104);

        const barX = 68;
        const barY = 300;
        for (let i = 0; i < 28; i++) {
            const bw = (i % 3 === 0) ? 8 : (i % 2 === 0 ? 5 : 3);
            ctx2d.fillRect(barX + i * 13, barY, bw, 96);
        }
        ctx2d.textAlign = 'center';
        ctx2d.font = '600 20px sans-serif';
        ctx2d.fillText('8 809412 003005 · 12M', w * 0.5, 434, w - 96);
    }, { width: 512, height: 512, roughness: 0.60, metalness: 0.04 });

    mountSurfaceDecal('lotion_rear_label', bottleShell, matRearLabel, [L.rBody * 1.12, L.bottleH * 0.42], {
        face: '-z',
        surfaceOffset: 0.0045 * S,
        offsetUV: [0, -L.bottleH * 0.06],
        conformToSurface: 'auto',
        conformSegX: 12,
        conformSegY: 4,
        parent: animGroup
    });

    const neckThreadPts = [
        [0, 0],
        [L.rNeck * 1.06, 0],
        [L.rNeck * 1.08, 0.016 * S],
        [L.rNeck * 1.04, 0.028 * S],
        [0, 0.028 * S]
    ];
    const neckThreads = makeMesh('lotion_neck_threads', makeLatheProfile(neckThreadPts, latheSeg), matMetal);
    neckThreads.position.set(0, L.bottleBaseY + L.bottleH - 0.004 * S, 0);
    animGroup.add(neckThreads);

    const collarPts = [
        [0, 0],
        [L.rCollar * 0.96, 0],
        [L.rCollar, 0.010 * S],
        [L.rCollar, L.collarH - 0.012 * S],
        [L.rCollar * 0.92, L.collarH],
        [0, L.collarH]
    ];
    const screwCollar = markNamedPart(makeMesh('lotion_screw_collar', makeLatheProfile(collarPts, latheSeg), matPump));
    screwCollar.position.set(0, L.collarBaseY, 0);
    animGroup.add(screwCollar);

    const ribGeo = makeRoundedBox(0.014 * S, L.collarH * 0.78, 0.016 * S, 0.004 * S, 2, 2.4);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const rib = makeMesh(`lotion_collar_rib_${i}`, ribGeo, matMetal);
        rib.position.set(
            Math.sin(ang) * (L.rCollar - 0.001 * S),
            L.collarBaseY + L.collarH * 0.5,
            Math.cos(ang) * (L.rCollar - 0.001 * S)
        );
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const bezelPts = [
        [0, 0],
        [L.rCollar * 0.86, 0],
        [L.rCollar * 0.82, 0.012 * S],
        [L.rStem * 1.45, 0.024 * S],
        [0, 0.024 * S]
    ];
    const collarBezel = makeMesh('lotion_collar_bezel', makeLatheProfile(bezelPts, latheSeg), matMetal);
    collarBezel.position.set(0, L.collarTopY - 0.006 * S, 0);
    animGroup.add(collarBezel);

    if (hasSafetyClip) {
        const clipArcPts = [];
        const clipR = L.rStem + 0.014 * S;
        const clipY = L.collarTopY + 0.044 * S;
        for (let i = 0; i <= 10; i++) {
            const ang = -Math.PI * 0.72 + (i / 10) * Math.PI * 1.44;
            clipArcPts.push([Math.cos(ang) * clipR, clipY, Math.sin(ang) * clipR]);
        }
        const safetyClipRing = markNamedPart(makeMesh(
            'lotion_safety_clip_c',
            makeTaperedTube(clipArcPts, 0.011 * S, 16, tubeRadSeg, { profile: 'rect', aspect: 1.4, capEnds: true }),
            matMetal
        ));
        animGroup.add(safetyClipRing);

        const safetyTab = makeMesh(
            'lotion_safety_clip_tab',
            makeRoundedBox(0.068 * S, 0.030 * S, 0.026 * S, 0.007 * S, 2, roleProfile.smoothness),
            matMetal
        );
        safetyTab.position.set(clipR + 0.030 * S, clipY, 0);
        animGroup.add(safetyTab);

        const tabRidge = makeMesh(
            'lotion_safety_clip_ridge',
            makeRoundedBox(0.010 * S, 0.022 * S, 0.032 * S, 0.003 * S, 2, 2.3),
            matPump
        );
        tabRidge.position.set(clipR + 0.048 * S, clipY, 0);
        animGroup.add(tabRidge);
    }

    const pumpHeadPivot = markNamedPart(mountPivotAtLocal('pump_head_pivot', animGroup, [0, L.pumpPivotY, 0], {
        role: 'pump_actuator',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.045 * S, 0] },
        defaultOpenRatio: 0
    }));

    const stemPts = [
        [0, -0.020 * S],
        [L.rStem, -0.020 * S],
        [L.rStem, L.stemH + 0.012 * S],
        [0, L.stemH + 0.012 * S]
    ];
    const pumpStem = makeMesh('lotion_stem_housing', makeLatheProfile(stemPts, latheSeg), matMetal);
    pumpHeadPivot.add(pumpStem);

    const crownPts = [
        [0, L.stemH],
        [L.rCrown * 0.86, L.stemH],
        [L.rCrown, L.stemH + 0.016 * S],
        [L.rCrown, L.stemH + L.crownH - 0.018 * S],
        [L.rCrown * 0.90, L.stemH + L.crownH],
        [L.rCrown * 0.62, L.stemH + L.crownH - 0.002 * S],
        [0, L.stemH + L.crownH - 0.004 * S]
    ];
    const pumpCrown = markNamedPart(makeMesh('lotion_pump_crown', makeLatheProfile(crownPts, latheSeg), matPump));
    pumpHeadPivot.add(pumpCrown);

    const matTopIcon = makeCanvasDecal('mat_pump_top_icon', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.pump;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0.35, Math.PI * 1.65);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.metal;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.78);
        ctx2d.lineTo(w * 0.36, h * 0.54);
        ctx2d.lineTo(w * 0.64, h * 0.54);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('OPEN', w * 0.5, h * 0.42, w * 0.56);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.44, metalness: 0.12 });

    mountSurfaceDecal('lotion_top_press_icon', pumpCrown, matTopIcon, [L.rCrown * 1.25, L.rCrown * 1.25], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: pumpHeadPivot
    });

    const spoutCollarPts = [
        [0, 0],
        [0.032 * S, 0],
        [0.032 * S, 0.022 * S],
        [0.026 * S, 0.028 * S],
        [0, 0.028 * S]
    ];
    const spoutCollar = makeMesh('lotion_spout_collar', makeLatheProfile(spoutCollarPts, 16), matMetal);
    spoutCollar.rotation.x = Math.PI * 0.5;
    spoutCollar.position.set(0, L.stemH + 0.044 * S, L.rCrown * 0.86);
    pumpHeadPivot.add(spoutCollar);

    const spoutPts = [
        [0, L.stemH + 0.044 * S, L.rCrown * 0.45],
        [0, L.stemH + 0.046 * S, L.rCrown + 0.065 * S],
        [0, L.stemH + 0.040 * S, L.rCrown + 0.145 * S],
        [0, L.spoutTipLocalY, L.spoutTipLocalZ]
    ];
    const spoutRadii = [0.027 * S, 0.024 * S, 0.019 * S, 0.015 * S];
    const spoutNeck = markNamedPart(makeMesh(
        'lotion_spout_neck',
        makeTaperedTube(spoutPts, spoutRadii, 16, tubeRadSeg, { profile: 'd_trim', aspect: 0.92, normalHint: [0, 1, 0], capEnds: true }),
        matPump
    ));
    pumpHeadPivot.add(spoutNeck);

    const spoutTipPts = [
        [0, 0],
        [0.017 * S, 0],
        [0.017 * S, 0.014 * S],
        [0.014 * S, 0.018 * S],
        [0, 0.018 * S]
    ];
    const spoutTip = makeMesh('lotion_spout_tip', makeLatheProfile(spoutTipPts, 16), matMetal);
    spoutTip.rotation.x = Math.PI * 0.82;
    spoutTip.position.set(0, L.spoutTipLocalY + 0.008 * S, L.spoutTipLocalZ - 0.004 * S);
    pumpHeadPivot.add(spoutTip);

    const spoutOrifice = makeMesh('lotion_spout_orifice', new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.010 * S, 8), matOrifice);
    spoutOrifice.rotation.x = Math.PI * 0.82;
    spoutOrifice.position.set(0, L.spoutTipLocalY - 0.002 * S, L.spoutTipLocalZ + 0.002 * S);
    pumpHeadPivot.add(spoutOrifice);

    if (!hasSafetyClip) {
        const dropPts = [
            [0, 0],
            [0.007 * S, 0.003 * S],
            [0.012 * S, 0.011 * S],
            [0.010 * S, 0.021 * S],
            [0.004 * S, 0.028 * S],
            [0, 0.030 * S]
        ];
        const lotionDrop = makeMesh('lotion_lotion_drop', makeLatheProfile(dropPts, 14), matCream);
        lotionDrop.position.set(0, L.spoutTipLocalY - 0.028 * S, L.spoutTipLocalZ + 0.003 * S);
        pumpHeadPivot.add(lotionDrop);
    }

    addSocket('label_anchor', animGroup, [0, L.totalTopY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('nozzle_tip', pumpHeadPivot, [0, L.spoutTipLocalY - 0.008 * S, L.spoutTipLocalZ + 0.005 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([bottleShell, screwCollar, pumpCrown], { name: 'col_lotion_body', type: 'capsule', parentNode: animGroup, layer: 'prop' });
    if (plinthBaseMesh) {
        addAutoCollider(plinthBaseMesh, { name: 'col_lotion_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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
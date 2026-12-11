// Asset: vintage_film_camera | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'vintage_film_camera',
    name: 'Vintage 35mm Film Camera',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_display', 'retro_camera'],
    sceneTags: ['camera', 'film', 'vintage', 'photography', 'product', 'ecommerce', 'retro', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silver_leather', options: ['silver_leather', 'obsidian_stealth', 'brass_walnut'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lensLength: { type: 'number', group: 'proportion', default: 0.36, min: 0.24, max: 0.56, step: 0.04 },
        hasFlashUnit: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Silver SLR',
            values: { colorway: 'silver_leather', accentColor: '', lensLength: 0.36, hasFlashUnit: true, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stealth Pancake 35mm',
            values: { colorway: 'obsidian_stealth', accentColor: '', lensLength: 0.24, hasFlashUnit: false, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Brass Telephoto Collector',
            values: { colorway: 'brass_walnut', accentColor: '', lensLength: 0.52, hasFlashUnit: true, hasPedestal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Studio Metering',
            values: { colorway: 'obsidian_stealth', accentColor: '#FF9E2C', lensLength: 0.40, hasFlashUnit: true, hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Walnut Rangefinder Clean',
            values: { colorway: 'brass_walnut', accentColor: '#00E5FF', lensLength: 0.32, hasFlashUnit: false, hasPedestal: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['vintage_film_canister', 'studio_camera_tripod', 'retro_light_meter', 'polaroid_instant_camera'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silver_leather', 'obsidian_stealth', 'brass_walnut'], 'silver_leather');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lensLength = clamp(options.lensLength, 0.24, 0.56, 0.36);
    const hasFlashUnit = options.hasFlashUnit !== undefined ? Boolean(options.hasFlashUnit) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, lensLength, hasFlashUnit, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        silver_leather: {
            metal: '#C2CCD6',
            metalDark: '#363C45',
            leather: '#2C2F36',
            rubber: '#23262B',
            accent: '#C93B4B',
            plinth: '#262B34',
            glow: '#FF9E2C',
            optics: '#1B3A5C',
            label: 'MODEL 35-SLR · 50MM F/1.4'
        },
        obsidian_stealth: {
            metal: '#3A414A',
            metalDark: '#232830',
            leather: '#1F2228',
            rubber: '#181B20',
            accent: '#D4A24C',
            plinth: '#1E232B',
            glow: '#00E5FF',
            optics: '#1E4658',
            label: 'STEALTH 35-PRO · T/1.8'
        },
        brass_walnut: {
            metal: '#D4A24C',
            metalDark: '#47392E',
            leather: '#6E4726',
            rubber: '#2A231E',
            accent: '#C93B4B',
            plinth: '#2B2420',
            glow: '#FF9E2C',
            optics: '#264A42',
            label: 'HERITAGE BRASS · 35MM'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.silver_leather;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 1.14 * S,
        plinthH: 0.14 * S,
        plinthD: 0.86 * S,
        plinthPadH: 0.022 * S,
        bodyW: 0.92 * S,
        bodyD: 0.31 * S,
        baseH: 0.064 * S,
        midH: 0.34 * S,
        topH: 0.092 * S,
        prismW: 0.34 * S,
        prismH: 0.175 * S,
        prismD: 0.275 * S,
        lensLen: lensLength * S,
        rLensMount: 0.205 * S,
        rLensBarrel: 0.184 * S,
        rLensFront: 0.172 * S,
        rDial: 0.068 * S,
        rRewind: 0.062 * S,
        rShutter: 0.032 * S,
        flashW: 0.28 * S,
        flashH: 0.30 * S,
        flashD: 0.18 * S,
        camBaseY: hasPedestal ? (0.14 + 0.018) * S : 0
    });

    const camMidY = L.camBaseY + L.baseH + L.midH * 0.5;
    const camTopPlateY = L.camBaseY + L.baseH + L.midH + L.topH * 0.5;
    const camDeckTopY = L.camBaseY + L.baseH + L.midH + L.topH;
    const lensCenterY = camMidY - 0.008 * S;
    const lensMountZ = L.bodyD * 0.5 - 0.012 * S;
    const smooth = roleProfile.smoothness || 2.55;

    const matMetal = makeMat('mat_cam_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.25
    });
    const matMetalDark = makeMat('mat_cam_metal_dark', 'metal_hardware', {
        color: pal.metalDark, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.84
    });
    const matLeather = makeMat('mat_cam_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.78, metalness: 0.03, microKind: colorway === 'brass_walnut' ? 'wood' : 'leather'
    });
    const matRubber = makeMat('mat_cam_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matAccent = makeMat('mat_cam_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.34, metalness: 0.24, hdrClearcoat: 0.45
    });
    const matPlinth = makeMat('mat_cam_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matOpticalCore = makeMat('mat_cam_optics_core', 'secondary_trim', {
        color: pal.optics, roughness: 0.10, metalness: 0.44, hdrClearcoat: 0.90, hdrClearcoatRoughness: 0.06
    });
    const matGlass = makeMat('mat_cam_glass', 'glass_clear', {
        color: '#9ED8F8', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cam_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silver_leather;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cam_metal) matByName.mat_cam_metal.color.set(p.metal);
        if (matByName.mat_cam_metal_dark) matByName.mat_cam_metal_dark.color.set(p.metalDark);
        if (matByName.mat_cam_leather) matByName.mat_cam_leather.color.set(p.leather);
        if (matByName.mat_cam_rubber) matByName.mat_cam_rubber.color.set(p.rubber);
        if (matByName.mat_cam_accent) matByName.mat_cam_accent.color.set(p.accent);
        if (matByName.mat_cam_plinth) matByName.mat_cam_plinth.color.set(p.plinth);
        if (matByName.mat_cam_optics_core) matByName.mat_cam_optics_core.color.set(p.optics);
        if (matByName.mat_cam_glow) {
            matByName.mat_cam_glow.color.set(g);
            setDayEmissive(matByName.mat_cam_glow, g, 0.28);
            setNightEmissive(matByName.mat_cam_glow, g, 1.55);
        }
    });

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'camera_showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, smooth),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const padMesh = makeMesh(
            'camera_plinth_top_pad',
            makeRoundedBox(L.plinthW * 0.88, L.plinthPadH, L.plinthD * 0.84, 0.010 * S, 2, smooth),
            matMetalDark
        );
        padMesh.position.set(0, L.plinthH + L.plinthPadH * 0.36, 0);
        animGroup.add(padMesh);

        const footGeo = makeRoundedBox(0.12 * S, 0.024 * S, 0.12 * S, 0.008 * S, 2, smooth);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`camera_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.012 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'camera_spec_plaque_bezel',
            makeRoundedBox(0.42 * S, 0.092 * S, 0.038 * S, 0.010 * S, 2, smooth),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_cam_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#12161E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F2F5F8';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(pal.label, w * 0.5, h * 0.42, w - 48);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 20px monospace';
            ctx2d.fillText('MECHANICAL SHUTTER · ISO 400', w * 0.5, h * 0.72, w - 48);
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('camera_spec_plaque_face', plaqueHousing, matPlaque, [0.36 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const basePlate = markNamedPart(makeMesh(
        'camera_base_plate',
        makeRoundedBox(L.bodyW + 0.012 * S, L.baseH, L.bodyD + 0.010 * S, 0.022 * S, 3, smooth),
        matMetal
    ));
    basePlate.position.set(0, L.camBaseY + L.baseH * 0.5, 0);
    animGroup.add(basePlate);

    const bodyLeather = markNamedPart(makeMesh(
        'camera_body_chassis',
        makeRoundedBox(L.bodyW, L.midH + 0.014 * S, L.bodyD, 0.028 * S, 3, smooth),
        matLeather
    ));
    bodyLeather.position.set(0, camMidY, 0);
    animGroup.add(bodyLeather);

    const topPlate = markNamedPart(makeMesh(
        'camera_top_deck',
        makeRoundedBox(L.bodyW + 0.012 * S, L.topH, L.bodyD + 0.010 * S, 0.024 * S, 3, smooth),
        matMetal
    ));
    topPlate.position.set(0, camTopPlateY, 0);
    animGroup.add(topPlate);

    const gripBulge = markNamedPart(makeMesh(
        'camera_ergonomic_grip',
        makeRoundedBox(0.115 * S, L.midH * 0.88, 0.088 * S, 0.032 * S, 3, smooth),
        matRubber
    ));
    gripBulge.position.set(-L.bodyW * 0.38, camMidY - 0.006 * S, L.bodyD * 0.5 + 0.012 * S);
    animGroup.add(gripBulge);

    const gripTrim = makeMesh(
        'camera_grip_accent_stripe',
        makeRoundedBox(0.018 * S, L.midH * 0.72, 0.018 * S, 0.005 * S, 2, smooth),
        matAccent
    );
    gripTrim.position.set(-L.bodyW * 0.32, camMidY - 0.006 * S, L.bodyD * 0.5 + 0.008 * S);
    animGroup.add(gripTrim);

    const prismPts = [
        [-L.prismW * 0.5, 0],
        [L.prismW * 0.5, 0],
        [L.prismW * 0.41, L.prismH * 0.48],
        [L.prismW * 0.17, L.prismH],
        [-L.prismW * 0.17, L.prismH],
        [-L.prismW * 0.41, L.prismH * 0.48]
    ];
    const prismGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prismPts, L.prismD, 0.012 * S, {
        axis: 'z', cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 3
    }));
    const pentaprism = markNamedPart(makeMesh('camera_pentaprism_housing', prismGeo, matMetal));
    pentaprism.position.set(0, camDeckTopY - 0.014 * S, 0.005 * S);
    animGroup.add(pentaprism);

    const nameplatePanel = makeMesh(
        'camera_front_nameplate',
        makeRoundedBox(L.prismW * 0.68, L.prismH * 0.42, 0.022 * S, 0.006 * S, 2, smooth),
        matMetalDark
    );
    nameplatePanel.position.set(0, camDeckTopY + L.prismH * 0.32, L.prismD * 0.5 + 0.008 * S);
    animGroup.add(nameplatePanel);

    const matNameplate = makeCanvasDecal('mat_cam_nameplate_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#C8D2DC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = 'bold 48px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OPENPOLY', w * 0.5, h * 0.52, w - 40);
    }, { width: 512, height: 144, transparent: false });
    mountSurfaceDecal('camera_nameplate_face', nameplatePanel, matNameplate, [L.prismW * 0.60, L.prismH * 0.34], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const hotShoeBaseY = camDeckTopY + L.prismH - 0.004 * S;
    const hotShoePlate = makeMesh(
        'camera_hot_shoe_plate',
        makeRoundedBox(0.115 * S, 0.018 * S, 0.115 * S, 0.004 * S, 2, smooth),
        matMetalDark
    );
    hotShoePlate.position.set(0, hotShoeBaseY + 0.006 * S, 0.004 * S);
    animGroup.add(hotShoePlate);

    for (const sx of [-1, 1]) {
        const rail = makeMesh(
            `camera_hot_shoe_rail_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.020 * S, 0.018 * S, 0.108 * S, 0.004 * S, 2, smooth),
            matMetal
        );
        rail.position.set(sx * 0.048 * S, hotShoeBaseY + 0.018 * S, 0.004 * S);
        animGroup.add(rail);
    }

    const syncPin = makeMesh('camera_hot_shoe_sync_pin', new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.012 * S, 10), matAccent);
    syncPin.position.set(0, hotShoeBaseY + 0.015 * S, 0.004 * S);
    animGroup.add(syncPin);

    const mountCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rLensMount * 1.06, 0],
        [L.rLensMount * 1.06, 0.026 * S],
        [L.rLensMount, 0.042 * S],
        [0, 0.042 * S]
    ], lodSeg(32, 18));
    const lensMountCollar = markNamedPart(makeMesh('camera_lens_bayonet_collar', mountCollarGeo, matMetal));
    lensMountCollar.rotation.x = Math.PI * 0.5;
    lensMountCollar.position.set(0, lensCenterY, lensMountZ);
    animGroup.add(lensMountCollar);

    const redIndexDot = makeMesh('camera_lens_index_dot', new THREE.SphereGeometry(0.011 * S, 8, 6), matAccent);
    redIndexDot.position.set(0, lensCenterY + L.rLensMount * 0.96, lensMountZ + 0.036 * S);
    animGroup.add(redIndexDot);

    const apertureLen = L.lensLen * 0.24;
    const apertureGeo = makeLatheProfile([
        [0, 0],
        [L.rLensBarrel * 1.03, 0],
        [L.rLensBarrel * 1.05, apertureLen * 0.25],
        [L.rLensBarrel * 1.05, apertureLen * 0.80],
        [L.rLensBarrel * 0.98, apertureLen],
        [0, apertureLen]
    ], lodSeg(32, 18));
    const apertureRing = markNamedPart(makeMesh('camera_lens_aperture_ring', apertureGeo, matMetalDark));
    apertureRing.rotation.x = Math.PI * 0.5;
    apertureRing.position.set(0, lensCenterY, lensMountZ + 0.036 * S);
    animGroup.add(apertureRing);

    const focusStartZ = lensMountZ + 0.032 * S + apertureLen;
    const focusLen = L.lensLen * 0.52;
    const lensRingPivot = markNamedPart(mountPivotAtLocal('lens_ring_pivot', animGroup, [0, lensCenterY, focusStartZ], {
        role: 'focus_ring', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));

    const focusBarrelGeo = makeLatheProfile([
        [0, 0],
        [L.rLensBarrel, 0],
        [L.rLensBarrel * 1.02, focusLen * 0.14],
        [L.rLensBarrel * 1.02, focusLen * 0.86],
        [L.rLensFront * 1.02, focusLen],
        [0, focusLen]
    ], lodSeg(32, 18));
    const focusBarrel = makeMesh('camera_lens_focus_barrel', focusBarrelGeo, matRubber);
    focusBarrel.rotation.x = Math.PI * 0.5;
    lensRingPivot.add(focusBarrel);

    const gripRibCount = lodSeg(18, 12);
    const gripRibGeo = makeRoundedBox(0.012 * S, 0.010 * S, focusLen * 0.64, 0.003 * S, 2, 2.2);
    for (let i = 0; i < gripRibCount; i++) {
        const ang = (i / gripRibCount) * Math.PI * 2;
        const rib = makeMesh(`camera_lens_grip_rib_${i}`, gripRibGeo, matMetalDark);
        rib.position.set(Math.cos(ang) * (L.rLensBarrel * 1.02), Math.sin(ang) * (L.rLensBarrel * 1.02), focusLen * 0.50);
        rib.rotation.z = ang;
        lensRingPivot.add(rib);
    }
    gripRibGeo.dispose();

    const chromeAccentBandGeo = makeLatheProfile([
        [0, 0],
        [L.rLensFront * 1.045, 0],
        [L.rLensFront * 1.045, 0.022 * S],
        [0, 0.022 * S]
    ], lodSeg(32, 18));
    const chromeAccentBand = makeMesh('camera_lens_chrome_ring', chromeAccentBandGeo, matMetal);
    chromeAccentBand.rotation.x = Math.PI * 0.5;
    chromeAccentBand.position.set(0, 0, focusLen - 0.012 * S);
    lensRingPivot.add(chromeAccentBand);

    const hoodStartZ = focusLen + 0.004 * S;
    const hoodLen = L.lensLen * 0.24;
    const hoodGeo = makeLatheProfile([
        [L.rLensFront * 0.80, 0],
        [L.rLensFront * 1.03, 0],
        [L.rLensFront * 1.07, hoodLen * 0.88],
        [L.rLensFront * 1.04, hoodLen],
        [L.rLensFront * 0.90, hoodLen],
        [L.rLensFront * 0.82, hoodLen * 0.35],
        [L.rLensFront * 0.80, 0]
    ], lodSeg(32, 18));
    const lensFrontHood = markNamedPart(makeMesh('camera_lens_front_bezel', hoodGeo, matMetalDark));
    lensFrontHood.rotation.x = Math.PI * 0.5;
    lensFrontHood.position.set(0, 0, hoodStartZ);
    lensRingPivot.add(lensFrontHood);

    const innerOpticGeo = new THREE.SphereGeometry(L.rLensFront * 0.82, lodSeg(24, 14), lodSeg(14, 10), 0, Math.PI * 2, 0, Math.PI * 0.5);
    const innerOptic = makeMesh('camera_lens_optical_core', innerOpticGeo, matOpticalCore);
    innerOptic.rotation.x = Math.PI * 0.5;
    innerOptic.scale.set(1, 0.32, 1);
    innerOptic.position.set(0, 0, hoodStartZ + hoodLen * 0.14);
    lensRingPivot.add(innerOptic);

    const frontGlassGeo = new THREE.SphereGeometry(L.rLensFront * 0.86, lodSeg(24, 14), lodSeg(14, 10), 0, Math.PI * 2, 0, Math.PI * 0.5);
    const frontGlass = markNamedPart(makeMesh('camera_lens_front_glass', frontGlassGeo, matGlass, false));
    frontGlass.rotation.x = Math.PI * 0.5;
    frontGlass.scale.set(1, 0.36, 1);
    frontGlass.position.set(0, 0, hoodStartZ + hoodLen * 0.34);
    lensRingPivot.add(frontGlass);

    const dialGeo = makeLatheProfile([
        [0, 0],
        [L.rDial * 1.06, 0],
        [L.rDial * 1.06, 0.018 * S],
        [L.rDial, 0.022 * S],
        [L.rDial, 0.068 * S],
        [L.rDial * 0.92, 0.074 * S],
        [0, 0.074 * S]
    ], lodSeg(24, 14));
    const shutterDial = markNamedPart(makeMesh('camera_shutter_speed_dial', dialGeo, matMetalDark));
    shutterDial.position.set(-L.bodyW * 0.25, camDeckTopY - 0.008 * S, 0.015 * S);
    animGroup.add(shutterDial);

    const matDialDecal = makeCanvasDecal('mat_cam_shutter_dial_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#181B20';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4DCE4';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        const speeds = ['1000', '500', '250', '125', '60', '30', '15', 'B'];
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        speeds.forEach((lbl, idx) => {
            const a = (idx / speeds.length) * Math.PI * 2 - Math.PI * 0.5;
            ctx2d.fillStyle = lbl === 'B' ? '#FF5252' : '#F4F6F8';
            ctx2d.fillText(lbl, cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * h * 0.30, 64);
        });
        ctx2d.fillStyle = '#C93B4B';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, { size: 256, clipCircle: true });
    mountSurfaceDecal('camera_shutter_dial_face', shutterDial, matDialDecal, [L.rDial * 1.62, L.rDial * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const shutterCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rShutter * 1.48, 0],
        [L.rShutter * 1.32, 0.030 * S],
        [0, 0.030 * S]
    ], lodSeg(18, 12));
    const shutterCollar = makeMesh('camera_shutter_collar', shutterCollarGeo, matMetal);
    shutterCollar.position.set(-L.bodyW * 0.39, camDeckTopY - 0.006 * S, 0.056 * S);
    animGroup.add(shutterCollar);

    const shutterBtnGeo = makeLatheProfile([
        [0, 0],
        [L.rShutter, 0],
        [L.rShutter, 0.044 * S],
        [L.rShutter * 0.84, 0.052 * S],
        [0, 0.048 * S]
    ], lodSeg(18, 12));
    const shutterButton = markNamedPart(makeMesh('camera_shutter_button', shutterBtnGeo, matAccent));
    shutterButton.position.set(-L.bodyW * 0.39, camDeckTopY + 0.010 * S, 0.056 * S);
    animGroup.add(shutterButton);

    const advanceLeverPivot = markNamedPart(mountPivotAtLocal('advance_lever_pivot', animGroup, [-L.bodyW * 0.39, camDeckTopY + 0.012 * S, -0.022 * S], {
        role: 'film_advance_lever', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 42] }
    }));
    const leverHub = makeMesh('camera_advance_hub', new THREE.CylinderGeometry(0.036 * S, 0.042 * S, 0.036 * S, 16), matMetalDark);
    const leverArm = makeMesh('camera_advance_arm', makeRoundedBox(0.036 * S, 0.016 * S, 0.165 * S, 0.006 * S, 2, smooth), matMetal);
    leverArm.position.set(-0.022 * S, 0.008 * S, -0.072 * S);
    leverArm.rotation.y = 0.24;
    const leverTip = makeMesh('camera_advance_thumb_tip', makeRoundedBox(0.042 * S, 0.024 * S, 0.068 * S, 0.009 * S, 2, smooth), matRubber);
    leverTip.position.set(-0.044 * S, 0.008 * S, -0.145 * S);
    leverTip.rotation.y = 0.42;
    advanceLeverPivot.add(leverHub, leverArm, leverTip);

    const rewindPivot = markNamedPart(mountPivotAtLocal('rewind_crank_pivot', animGroup, [L.bodyW * 0.36, camDeckTopY - 0.006 * S, 0.0], {
        role: 'film_rewind_crank', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const rewindDrumGeo = makeLatheProfile([
        [0, 0],
        [L.rRewind * 1.12, 0],
        [L.rRewind * 1.12, 0.026 * S],
        [L.rRewind, 0.030 * S],
        [L.rRewind, 0.072 * S],
        [L.rRewind * 0.88, 0.078 * S],
        [0, 0.078 * S]
    ], lodSeg(22, 14));
    const rewindDrum = makeMesh('camera_rewind_drum', rewindDrumGeo, matMetal);
    const rewindArm = makeMesh('camera_rewind_arm', makeRoundedBox(0.095 * S, 0.016 * S, 0.028 * S, 0.005 * S, 2, smooth), matMetalDark);
    rewindArm.position.set(-0.038 * S, 0.082 * S, 0);
    const rewindKnob = makeMesh('camera_rewind_knob', new THREE.CylinderGeometry(0.016 * S, 0.014 * S, 0.046 * S, 12), matMetal);
    rewindKnob.position.set(-0.076 * S, 0.096 * S, 0);
    rewindKnob.rotation.z = 0.35;
    rewindPivot.add(rewindDrum, rewindArm, rewindKnob);

    const selfTimerBase = makeMesh('camera_self_timer_boss', new THREE.CylinderGeometry(0.024 * S, 0.028 * S, 0.022 * S, 12), matMetal);
    selfTimerBase.rotation.x = Math.PI * 0.5;
    selfTimerBase.position.set(L.bodyW * 0.31, camMidY + 0.04 * S, L.bodyD * 0.5 + 0.006 * S);
    const selfTimerLever = makeMesh('camera_self_timer_lever', makeRoundedBox(0.020 * S, 0.095 * S, 0.016 * S, 0.006 * S, 2, smooth), matMetal);
    selfTimerLever.position.set(L.bodyW * 0.31, camMidY + 0.08 * S, L.bodyD * 0.5 + 0.018 * S);
    selfTimerLever.rotation.z = -0.22;
    const frontTallyLed = markNamedPart(makeMesh('camera_front_tally_led', new THREE.SphereGeometry(0.013 * S, 10, 8), matGlow, false));
    frontTallyLed.position.set(L.bodyW * 0.37, camTopPlateY, L.bodyD * 0.5 + 0.006 * S);
    animGroup.add(selfTimerBase, selfTimerLever, frontTallyLed);

    for (const sx of [-1, 1]) {
        const lugStem = makeMesh(`camera_strap_lug_stem_${sx > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.036 * S, 10), matMetal);
        lugStem.rotation.z = Math.PI * 0.5;
        lugStem.position.set(sx * (L.bodyW * 0.5 + 0.012 * S), camMidY + L.midH * 0.28, 0);
        const lugRing = makeMesh(`camera_strap_lug_ring_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.028 * S, 0.007 * S, 8, 16), matMetal);
        lugRing.rotation.y = Math.PI * 0.5;
        lugRing.position.set(sx * (L.bodyW * 0.5 + 0.032 * S), camMidY + L.midH * 0.28, 0);
        animGroup.add(lugStem, lugRing);
    }

    const backDoor = markNamedPart(makeMesh(
        'camera_rear_film_door',
        makeRecessedPanel(L.bodyW * 0.86, L.midH * 0.86, 0.030 * S, 0.028 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }),
        matLeather
    ));
    backDoor.position.set(0, camMidY, -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(backDoor);

    const memoHolder = makeMesh(
        'camera_rear_memo_holder',
        makeRoundedBox(0.24 * S, 0.20 * S, 0.018 * S, 0.005 * S, 2, smooth),
        matMetalDark
    );
    memoHolder.position.set(0.04 * S, camMidY, -L.bodyD * 0.5 - 0.006 * S);
    animGroup.add(memoHolder);

    const matFilmTab = makeCanvasDecal('mat_cam_film_tab_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E8A838';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#181A20';
        ctx2d.fillRect(0, 0, w, h * 0.34);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ISO 400', w * 0.5, h * 0.18, w - 32);
        ctx2d.fillStyle = '#181A20';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('COLOR 35MM', w * 0.5, h * 0.56, w - 32);
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('36 EXP · DX', w * 0.5, h * 0.80, w - 32);
    }, { width: 256, height: 224, transparent: false });
    mountSurfaceDecal('camera_rear_film_tab', memoHolder, matFilmTab, [0.20 * S, 0.165 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const eyecupFrame = markNamedPart(makeMesh(
        'camera_viewfinder_eyecup',
        makeRecessedPanel(0.135 * S, 0.105 * S, 0.046 * S, 0.020 * S, 0.026 * S, 0.008 * S, { upAxis: '-z' }),
        matRubber
    ));
    eyecupFrame.position.set(0, camDeckTopY + L.prismH * 0.30, -L.prismD * 0.5 - 0.012 * S);
    const eyecupGlass = makeMesh('camera_viewfinder_glass', makeRoundedBox(0.088 * S, 0.062 * S, 0.010 * S, 0.003 * S, 2, 2.2), matOpticalCore);
    eyecupGlass.position.set(0, camDeckTopY + L.prismH * 0.30, -L.prismD * 0.5 - 0.008 * S);
    const rearThumbGrip = makeMesh('camera_rear_thumb_grip', makeRoundedBox(0.16 * S, 0.048 * S, 0.026 * S, 0.010 * S, 2, smooth), matRubber);
    rearThumbGrip.position.set(-L.bodyW * 0.32, camTopPlateY - 0.008 * S, -L.bodyD * 0.5 - 0.010 * S);
    const rearMeterLed = makeMesh('camera_rear_meter_led', makeRoundedBox(0.048 * S, 0.016 * S, 0.012 * S, 0.004 * S, 2, 2.2), matGlow, false);
    rearMeterLed.position.set(0.12 * S, camDeckTopY + L.prismH * 0.24, -L.prismD * 0.5 - 0.004 * S);
    animGroup.add(eyecupFrame, eyecupGlass, rearThumbGrip, rearMeterLed);

    const tripodSocket = makeMesh('camera_bottom_tripod_boss', new THREE.CylinderGeometry(0.036 * S, 0.036 * S, 0.010 * S, 14), matMetalDark);
    tripodSocket.position.set(0, L.camBaseY + 0.004 * S, 0);
    const batteryCap = makeMesh('camera_bottom_battery_cap', new THREE.CylinderGeometry(0.052 * S, 0.052 * S, 0.008 * S, 16), matMetalDark);
    batteryCap.position.set(-L.bodyW * 0.26, L.camBaseY + 0.003 * S, 0);
    animGroup.add(tripodSocket, batteryCap);

    let topAnchorY = hotShoeBaseY + 0.04 * S;

    if (hasFlashUnit) {
        const flashFootY = hotShoeBaseY + 0.020 * S;
        const flashFoot = makeMesh('camera_flash_shoe_foot', makeRoundedBox(0.095 * S, 0.036 * S, 0.095 * S, 0.008 * S, 2, smooth), matMetalDark);
        flashFoot.position.set(0, flashFootY + 0.014 * S, 0.004 * S);
        const flashLockWheel = makeMesh('camera_flash_lock_wheel', new THREE.CylinderGeometry(0.058 * S, 0.058 * S, 0.022 * S, 18), matMetal);
        flashLockWheel.position.set(0, flashFootY + 0.032 * S, 0.004 * S);

        const flashBodyY = flashFootY + 0.036 * S + L.flashH * 0.5;
        const flashBody = markNamedPart(makeMesh(
            'camera_flash_unit_body',
            makeRoundedBox(L.flashW, L.flashH, L.flashD, 0.024 * S, 3, smooth),
            matMetalDark
        ));
        flashBody.position.set(0, flashBodyY, 0.006 * S);

        const flashBay = makeMesh(
            'camera_flash_reflector_bay',
            makeRecessedPanel(L.flashW * 0.84, L.flashH * 0.54, 0.034 * S, 0.018 * S, 0.022 * S, 0.006 * S, { upAxis: '+z' }),
            matMetal
        );
        flashBay.position.set(0, flashBodyY + L.flashH * 0.14, 0.006 * S + L.flashD * 0.5 - 0.008 * S);

        const flashLens = makeMesh(
            'camera_flash_fresnel_lens',
            makeRoundedBox(L.flashW * 0.72, L.flashH * 0.42, 0.012 * S, 0.004 * S, 2, 2.2),
            matGlass,
            false
        );
        flashLens.position.set(0, flashBodyY + L.flashH * 0.14, 0.006 * S + L.flashD * 0.5 + 0.006 * S);

        const flashReadyLed = makeMesh('camera_flash_ready_led', new THREE.SphereGeometry(0.014 * S, 10, 8), matGlow, false);
        flashReadyLed.position.set(L.flashW * 0.30, flashBodyY - L.flashH * 0.22, 0.006 * S - L.flashD * 0.5 - 0.004 * S);

        const flashSwitch = makeMesh('camera_flash_power_switch', makeRoundedBox(0.038 * S, 0.024 * S, 0.016 * S, 0.005 * S, 2, smooth), matAccent);
        flashSwitch.position.set(-L.flashW * 0.26, flashBodyY - L.flashH * 0.22, 0.006 * S - L.flashD * 0.5 - 0.004 * S);

        animGroup.add(flashFoot, flashLockWheel, flashBody, flashBay, flashLens, flashReadyLed, flashSwitch);
        topAnchorY = flashBodyY + L.flashH * 0.5 + 0.04 * S;
    }

    addSocket('label_anchor', animGroup, [0, topAnchorY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('hot_shoe', animGroup, [0, hotShoeBaseY + 0.022 * S, 0.004 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_camera_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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
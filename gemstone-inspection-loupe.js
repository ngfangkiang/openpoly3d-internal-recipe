// Asset: gemstone_inspection_loupe | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// 10X Triplet Gemstone Inspection Loupe on a velvet-lined jeweler's showcase plinth
// Features articulated teardrop swing case, optional 6-LED/UV ring, and faceted display gem

export const meta = {
    id: 'gemstone_inspection_loupe',
    name: 'Gemstone Inspection Loupe',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'optical_inspection', 'hinge_fold'],
    sceneTags: ['gemstone', 'loupe', 'magnifier', 'jewelry', 'optical', 'luxury', 'product', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_brass', options: ['royal_brass', 'studio_chrome', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lensDiameter: { type: 'number', group: 'proportion', default: 0.38, min: 0.32, max: 0.46, step: 0.02 },
        openAmount: { type: 'number', group: 'proportion', default: 0.78, min: 0.25, max: 1.0, step: 0.05 },
        hasLedRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Brass 10X Loupe', values: { colorway: 'royal_brass', accentColor: '', lensDiameter: 0.38, openAmount: 0.78, hasLedRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Chrome Loupe', values: { colorway: 'studio_chrome', accentColor: '', lensDiameter: 0.32, openAmount: 0.35, hasLedRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Obsidian UV Loupe', values: { colorway: 'obsidian_gold', accentColor: '', lensDiameter: 0.46, openAmount: 0.95, hasLedRing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night UV Inspection', values: { colorway: 'studio_chrome', accentColor: '#00E5FF', lensDiameter: 0.38, openAmount: 0.85, hasLedRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Classic Mechanical Brass', values: { colorway: 'royal_brass', accentColor: '#FF9E2C', lensDiameter: 0.42, openAmount: 0.55, hasLedRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['faceted_diamond_display', 'jeweler_caliper_gauge', 'velvet_ring_box', 'gemological_uv_torch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        makeOffsetGroup, mountPivotAtLocal, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeFaceted, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_brass', 'studio_chrome', 'obsidian_gold'], 'royal_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lensDiameter = clamp(options.lensDiameter, 0.32, 0.46, 0.38);
    const openAmount = clamp(options.openAmount, 0.25, 1.0, 0.78);
    const hasLedRing = options.hasLedRing !== undefined ? Boolean(options.hasLedRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, lensDiameter, openAmount, hasLedRing, nightMode, scale: S });

    const PALETTES = {
        royal_brass: {
            metal: '#D4A24C',
            barrel: '#B8893A',
            trim: '#2E343D',
            plinth: '#5C3A24',
            velvet: '#5E202E',
            rubber: '#242830',
            gem: '#26C478',
            led: '#FFE4A8',
            plaqueBg: '#171412'
        },
        studio_chrome: {
            metal: '#C4CFD9',
            barrel: '#4B5563',
            trim: '#262C36',
            plinth: '#2E3440',
            velvet: '#22334D',
            rubber: '#1E222A',
            gem: '#2F6FD6',
            led: '#00E5FF',
            plaqueBg: '#121821'
        },
        obsidian_gold: {
            metal: '#D99B58',
            barrel: '#2D323A',
            trim: '#1D2128',
            plinth: '#262426',
            velvet: '#3D1E36',
            rubber: '#1A1C22',
            gem: '#E03558',
            led: '#FF3B6B',
            plaqueBg: '#151218'
        }
    };

    const pal = PALETTES[colorway] || PALETTES.royal_brass;
    const ledHex = resolveHex(accentColor, pal.led);
    const gemHex = resolveHex(accentColor, pal.gem);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rBarrel = lensDiameter * 0.5 * S;
    const rLens = rBarrel * 0.76;
    const barrelHalfH = (0.105 + (lensDiameter - 0.38) * 0.14) * S;
    const hingeX = rBarrel + 0.085 * S;
    const rCaseTip = rBarrel + 0.044 * S;
    const rHingeBoss = 0.072 * S;
    const caseHalfH = barrelHalfH + (hasLedRing ? 0.056 * S : 0.030 * S);
    const casePlateT = 0.024 * S;
    const plinthW = 0.90 * S;
    const plinthH = 0.115 * S;
    const plinthD = 0.64 * S;
    const footH = 0.026 * S;
    const plinthTopY = footH + plinthH - 0.006 * S;
    const trayH = 0.032 * S;
    const trayTopY = plinthTopY + trayH - 0.006 * S;
    const loupeY = trayTopY + 0.44 * S;
    const loupeX = -0.06 * S;
    const loupeZ = -0.02 * S;
    const openAngleRad = (0.55 + openAmount * 2.15);

    const L = strictLayout({
        S, rBarrel, rLens, barrelHalfH, hingeX, rCaseTip, rHingeBoss,
        caseHalfH, casePlateT, plinthW, plinthH, plinthD, footH,
        plinthTopY, trayH, trayTopY, loupeY, loupeX, loupeZ, openAngleRad,
        gemWellX: -0.06 * S, gemWellZ: 0.08 * S, rGem: 0.075 * S
    });

    const matMetal = makeMat('mat_loupe_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matBarrel = makeMat('mat_loupe_barrel', 'primary_surface', {
        color: pal.barrel, roughness: 0.34, metalness: 0.44, hdrMetalness: 0.78, microKind: 'knurled_grip'
    });
    const matTrim = makeMat('mat_loupe_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.62, microKind: 'metal'
    });
    const matPlinth = makeMat('mat_loupe_plinth', 'wood_natural', {
        color: pal.plinth, roughness: 0.74, metalness: 0.04, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_loupe_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_loupe_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_loupe_lens', 'glass_clear', {
        color: '#D8F1FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matOpticalCore = makeMat('mat_loupe_optical_core', 'secondary_trim', {
        color: '#192636', roughness: 0.12, metalness: 0.28, hdrClearcoat: 0.75
    });
    const matGem = makeMat('mat_loupe_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.25 : 0.24,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.24,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const matLed = makeMat('mat_loupe_led', 'emissive_core', {
        color: ledHex, roughness: 0.12, metalness: 0.08,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_loupe_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.plaqueBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = ledHex;
        ctx2d.lineWidth = 2;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#F7F4EC';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('10X · 21MM TRIPLET', w * 0.5, h * 0.40, w - 72);
        ctx2d.fillStyle = pal.metal;
        ctx2d.font = '600 22px sans-serif';
        ctx2d.fillText('APLANATIC GEMOLOGICAL LOUPE', w * 0.5, h * 0.72, w - 72);
    }, {
        width: 512, height: 160, roughness: 0.28, metalness: 0.18,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
        nightEmissive: ledHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matMedallion = makeCanvasDecal('mat_loupe_medallion_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = ledHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.37, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.metal;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - 58);
        ctx2d.lineTo(cx + 46, cy - 18);
        ctx2d.lineTo(cx, cy + 44);
        ctx2d.lineTo(cx - 46, cy - 18);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = '#F7F4EC';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('10X', cx, cy - 6, w * 0.48);
        ctx2d.fillStyle = pal.metal;
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('OPTICAL', cx, cy + 68, w * 0.56);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.32
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
        const gLed = rHex(applied.accentColor, p.led);
        const gGem = rHex(applied.accentColor, p.gem);
        if (matByName.mat_loupe_metal) matByName.mat_loupe_metal.color.set(p.metal);
        if (matByName.mat_loupe_barrel) matByName.mat_loupe_barrel.color.set(p.barrel);
        if (matByName.mat_loupe_trim) matByName.mat_loupe_trim.color.set(p.trim);
        if (matByName.mat_loupe_plinth) matByName.mat_loupe_plinth.color.set(p.plinth);
        if (matByName.mat_loupe_velvet) matByName.mat_loupe_velvet.color.set(p.velvet);
        if (matByName.mat_loupe_rubber) matByName.mat_loupe_rubber.color.set(p.rubber);
        if (matByName.mat_loupe_gem) {
            matByName.mat_loupe_gem.color.set(gGem);
            setDayEmissive(matByName.mat_loupe_gem, gGem, 0.24);
            setNightEmissive(matByName.mat_loupe_gem, gGem, 1.25);
        }
        if (matByName.mat_loupe_led) {
            matByName.mat_loupe_led.color.set(gLed);
            setDayEmissive(matByName.mat_loupe_led, gLed, 0.35);
            setNightEmissive(matByName.mat_loupe_led, gLed, 1.65);
        }
        if (matByName.mat_loupe_plaque_decal) {
            setDayEmissive(matByName.mat_loupe_plaque_decal, gLed, 0.16);
            setNightEmissive(matByName.mat_loupe_plaque_decal, gLed, 0.95);
        }
    });

    // 1. Tiered Jeweler's Display Plinth & Feet
    const plinthGroup = makeGroup('loupe_plinth_group');
    animGroup.add(plinthGroup);

    const plinthBase = markNamedPart(makeMesh(
        'loupe_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinthBase.position.set(0, L.footH + L.plinthH * 0.5 - 0.006 * S, 0);
    plinthGroup.add(plinthBase);

    const velvetTray = markNamedPart(makeMesh(
        'loupe_velvet_tray',
        makeRoundedBox(L.plinthW - 0.075 * S, L.trayH, L.plinthD - 0.075 * S, 0.014 * S, 2, 2.4),
        matVelvet
    ));
    velvetTray.position.set(0, L.plinthTopY + L.trayH * 0.5 - 0.006 * S, 0);
    plinthGroup.add(velvetTray);

    const footGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.050 * S, L.footH * 0.55], [0.042 * S, L.footH], [0, L.footH]
    ], lodSeg(14, 10));
    const footCollarGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.056 * S, 0.012 * S], [0.048 * S, 0.016 * S], [0, 0.016 * S]
    ], lodSeg(14, 10));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const fx = sx * (L.plinthW * 0.40);
            const fz = sz * (L.plinthD * 0.37);
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`loupe_plinth_foot_${tag}`, footGeo, matRubber);
            foot.position.set(fx, 0, fz);
            const collar = makeMesh(`loupe_plinth_foot_collar_${tag}`, footCollarGeo, matMetal);
            collar.position.set(fx, L.footH - 0.012 * S, fz);
            plinthGroup.add(foot, collar);
        }
    }
    footGeo.dispose();
    footCollarGeo.dispose();

    // Front Engraved Spec Plaque & Rear Calibration Plate
    const plaqueBezel = markNamedPart(makeMesh(
        'loupe_plaque_bezel',
        makeRoundedBox(0.36 * S, 0.092 * S, 0.036 * S, 0.010 * S, 2, 2.55),
        matMetal
    ));
    mountOnBounds(plaqueBezel, plinthBase, '+z', 0.010 * S, [0, 0, 0], plinthGroup);
    mountSurfaceDecal('loupe_plaque_face', plaqueBezel, matPlaque, [0.31 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: plinthGroup
    });

    const rearPlate = makeMesh(
        'loupe_rear_serial_plate',
        makeRecessedPanel(0.30 * S, 0.068 * S, 0.026 * S, 0.014 * S, 0.010 * S, 0.004 * S),
        matTrim
    );
    rearPlate.rotation.y = Math.PI;
    mountOnBounds(rearPlate, plinthBase, '-z', 0.008 * S, [0, 0, 0], plinthGroup);

    const screwGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.012 * S, 8);
    for (const sx of [-1, 1]) {
        const rearScrew = makeMesh(`loupe_rear_screw_${sx > 0 ? 'l' : 'r'}`, screwGeo, matMetal);
        rearScrew.rotation.x = Math.PI * 0.5;
        rearScrew.position.set(sx * 0.125 * S, plinthBase.position.y, -L.plinthD * 0.5 - 0.010 * S);
        plinthGroup.add(rearScrew);
    }
    screwGeo.dispose();

    // 2. Velvet Gem Cradle & Faceted Showcase Gemstone (core_pivot)
    const gemWell = markNamedPart(makeMesh(
        'loupe_gem_well',
        makeRecessedPanel(0.24 * S, 0.034 * S, 0.24 * S, 0.022 * S, 0.018 * S, 0.005 * S, { upAxis: '+y' }),
        matMetal
    ));
    gemWell.position.set(L.gemWellX, L.trayTopY + 0.010 * S, L.gemWellZ);
    plinthGroup.add(gemWell);

    const gemCushion = makeMesh(
        'loupe_gem_cushion',
        makeLatheProfile([
            [0, 0], [0.088 * S, 0], [0.092 * S, 0.014 * S], [0.072 * S, 0.026 * S], [0, 0.028 * S]
        ], lodSeg(18, 12)),
        matVelvet
    );
    gemCushion.position.set(L.gemWellX, L.trayTopY + 0.008 * S, L.gemWellZ);
    plinthGroup.add(gemCushion);

    const prongY0 = L.trayTopY + 0.026 * S;
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const pA = [L.gemWellX + Math.cos(ang) * 0.052 * S, prongY0, L.gemWellZ + Math.sin(ang) * 0.052 * S];
        const pB = [L.gemWellX + Math.cos(ang) * 0.068 * S, prongY0 + 0.068 * S, L.gemWellZ + Math.sin(ang) * 0.068 * S];
        makeStrutBetween(`loupe_gem_prong_${i + 1}`, pA, pB, [0.009 * S, 0.006 * S], matMetal, {
            embed: 0.010 * S, radialSeg: 8, parent: plinthGroup
        });
    }

    const gemCenterY = prongY0 + 0.078 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.gemWellX, gemCenterY, L.gemWellZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.007 * S, bobHz: 0.7 }
    }));
    const gemCrown = makeLatheProfile([
        [0, -L.rGem * 0.92],
        [L.rGem * 0.96, 0.010 * S],
        [L.rGem * 0.96, 0.024 * S],
        [L.rGem * 0.62, L.rGem * 0.56],
        [0, L.rGem * 0.56]
    ], 8);
    const gemMesh = markNamedPart(makeMesh('loupe_showcase_gemstone', bakeConvexEdgeHighlight(makeFaceted(gemCrown), 0.24), matGem, false));
    corePivot.add(gemMesh);

    // 3. Presentation Pedestal Post & Hinge Support Yoke
    const loupeTiltGroup = makeGroup('loupe_assembly_frame');
    loupeTiltGroup.position.set(L.loupeX, L.loupeY, L.loupeZ);
    loupeTiltGroup.rotation.set(0.30, -0.16, 0.06);
    animGroup.add(loupeTiltGroup);
    loupeTiltGroup.updateMatrixWorld(true);

    const hingeWorldBot = new THREE.Vector3(L.hingeX, -L.caseHalfH - 0.055 * S, 0).applyMatrix4(loupeTiltGroup.matrix);
    const postBaseX = clamp(hingeWorldBot.x, -L.plinthW * 0.34, L.plinthW * 0.34, 0.22 * S);
    const postBaseZ = clamp(hingeWorldBot.z - 0.06 * S, -L.plinthD * 0.30, L.plinthD * 0.26, -0.06 * S);

    const postCollar = markNamedPart(makeMesh(
        'loupe_pedestal_collar',
        makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.092 * S, 0.020 * S], [0.068 * S, 0.044 * S], [0.052 * S, 0.054 * S], [0, 0.054 * S]
        ], lodSeg(20, 14)),
        matMetal
    ));
    postCollar.position.set(postBaseX, L.trayTopY - 0.008 * S, postBaseZ);
    plinthGroup.add(postCollar);

    makeStrutBetween(
        'loupe_pedestal_stem',
        [postBaseX, L.trayTopY + 0.036 * S, postBaseZ],
        [hingeWorldBot.x, hingeWorldBot.y, hingeWorldBot.z],
        [0.032 * S, 0.024 * S],
        matMetal,
        { embed: 0.018 * S, radialSeg: lodSeg(14, 10), parent: plinthGroup }
    );

    const yokeBoss = makeMesh(
        'loupe_hinge_support_boss',
        makeLatheProfile([
            [0, -L.caseHalfH - 0.072 * S],
            [0.042 * S, -L.caseHalfH - 0.072 * S],
            [0.046 * S, -L.caseHalfH - 0.030 * S],
            [0.034 * S, -L.caseHalfH - 0.008 * S],
            [0, -L.caseHalfH - 0.008 * S]
        ], lodSeg(16, 12)),
        matTrim
    );
    yokeBoss.position.set(L.hingeX, 0, 0);
    loupeTiltGroup.add(yokeBoss);

    // 4. Precision 10X Triplet Optical Barrel & Coated Lenses
    const barrelSeg = lodSeg(32, 22);
    const barrelGeo = makeLatheProfile([
        [0, -L.barrelHalfH * 0.62],
        [L.rLens * 0.90, -L.barrelHalfH * 0.62],
        [L.rLens * 0.98, -L.barrelHalfH],
        [L.rBarrel * 0.94, -L.barrelHalfH],
        [L.rBarrel, -L.barrelHalfH * 0.80],
        [L.rBarrel, -L.barrelHalfH * 0.36],
        [L.rBarrel * 1.05, -L.barrelHalfH * 0.28],
        [L.rBarrel * 1.05, L.barrelHalfH * 0.28],
        [L.rBarrel, L.barrelHalfH * 0.36],
        [L.rBarrel, L.barrelHalfH * 0.80],
        [L.rBarrel * 0.94, L.barrelHalfH],
        [L.rLens * 0.98, L.barrelHalfH],
        [L.rLens * 0.90, L.barrelHalfH * 0.62],
        [0, L.barrelHalfH * 0.62]
    ], barrelSeg);
    const barrelMesh = markNamedPart(makeMesh('loupe_optical_barrel', barrelGeo, matBarrel));
    loupeTiltGroup.add(barrelMesh);

    const bezelRingGeo = new THREE.TorusGeometry(L.rBarrel * 0.90, 0.015 * S, 10, barrelSeg);
    for (const sy of [-1, 1]) {
        const bezelRing = makeMesh(`loupe_bezel_ring_${sy > 0 ? 'top' : 'bot'}`, bezelRingGeo, matMetal);
        bezelRing.rotation.x = Math.PI * 0.5;
        bezelRing.position.set(0, sy * (L.barrelHalfH - 0.002 * S), 0);
        loupeTiltGroup.add(bezelRing);
    }
    bezelRingGeo.dispose();

    const coreDiskGeo = makeLatheProfile([
        [0, -L.barrelHalfH * 0.66],
        [L.rLens * 0.95, -L.barrelHalfH * 0.66],
        [L.rLens * 0.95, L.barrelHalfH * 0.66],
        [0, L.barrelHalfH * 0.66]
    ], barrelSeg);
    const opticalCore = makeMesh('loupe_optical_baffle_core', coreDiskGeo, matOpticalCore);
    loupeTiltGroup.add(opticalCore);

    const lensH = 0.036 * S;
    const lensDomeGeo = makeLatheProfile([
        [0, 0],
        [L.rLens * 0.96, 0],
        [L.rLens * 0.92, lensH * 0.42],
        [L.rLens * 0.65, lensH * 0.80],
        [L.rLens * 0.30, lensH * 0.96],
        [0, lensH]
    ], barrelSeg);
    const topLens = markNamedPart(makeMesh('loupe_lens_glass_top', lensDomeGeo, matGlass, false));
    topLens.position.set(0, L.barrelHalfH * 0.64, 0);
    const botLens = makeMesh('loupe_lens_glass_bot', lensDomeGeo, matGlass, false);
    botLens.rotation.x = Math.PI;
    botLens.position.set(0, -L.barrelHalfH * 0.64, 0);
    loupeTiltGroup.add(topLens, botLens);
    lensDomeGeo.dispose();

    // Knurled Grip Accent Ribs around Barrel Equator
    const ribGeo = makeRoundedBox(0.014 * S, L.barrelHalfH * 0.50, 0.014 * S, 0.004 * S, 2, 2.2);
    const ribCount = 12;
    for (let i = 0; i < ribCount; i++) {
        const ang = (i / ribCount) * Math.PI * 2;
        if (Math.abs(Math.sin(ang)) < 0.35 && Math.cos(ang) > 0.7) continue;
        const rib = makeMesh(`loupe_grip_rib_${i + 1}`, ribGeo, matMetal);
        rib.position.set(Math.cos(ang) * (L.rBarrel * 1.045), 0, Math.sin(ang) * (L.rBarrel * 1.045));
        rib.rotation.y = -ang;
        loupeTiltGroup.add(rib);
    }
    ribGeo.dispose();

    // Machined Hinge Lug, Pivot Pin & Lanyard Eyelet
    const hingeLug = markNamedPart(makeMesh(
        'loupe_hinge_lug',
        makeRoundedBox(0.14 * S, L.barrelHalfH * 1.18, 0.11 * S, 0.016 * S, 2, 2.5),
        matMetal
    ));
    hingeLug.position.set(L.rBarrel + 0.036 * S, 0, 0);
    loupeTiltGroup.add(hingeLug);

    const hingePin = makeMesh(
        'loupe_hinge_pin',
        makeLatheProfile([
            [0, -L.caseHalfH - L.casePlateT * 0.72],
            [0.032 * S, -L.caseHalfH - L.casePlateT * 0.72],
            [0.032 * S, L.caseHalfH + L.casePlateT * 0.72],
            [0, L.caseHalfH + L.casePlateT * 0.72]
        ], lodSeg(16, 12)),
        matMetal
    );
    hingePin.position.set(L.hingeX, 0, 0);
    loupeTiltGroup.add(hingePin);

    const eyeletRing = markNamedPart(makeMesh(
        'loupe_lanyard_eyelet',
        new THREE.TorusGeometry(0.034 * S, 0.009 * S, 8, 18),
        matMetal
    ));
    eyeletRing.position.set(L.hingeX + 0.088 * S, 0, 0);
    loupeTiltGroup.add(eyeletRing);

    // 5. Optional 6-LED / UV Illumination Ring & Micro-Switch Pod (Structure Knob)
    if (hasLedRing) {
        const ledRingY = -L.barrelHalfH - 0.014 * S;
        const ledCollar = markNamedPart(makeMesh(
            'loupe_led_ring_collar',
            new THREE.TorusGeometry(L.rBarrel * 0.86, 0.022 * S, 10, barrelSeg),
            matTrim
        ));
        ledCollar.rotation.x = Math.PI * 0.5;
        ledCollar.position.set(0, ledRingY, 0);
        loupeTiltGroup.add(ledCollar);

        const diodeGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const diode = makeMesh(`loupe_led_diode_${i + 1}`, diodeGeo, matLed, false);
            diode.position.set(Math.cos(ang) * L.rBarrel * 0.86, ledRingY - 0.016 * S, Math.sin(ang) * L.rBarrel * 0.86);
            loupeTiltGroup.add(diode);
        }
        diodeGeo.dispose();

        const batteryPod = markNamedPart(makeMesh(
            'loupe_led_battery_pod',
            makeRoundedBox(0.11 * S, L.barrelHalfH * 1.10, 0.085 * S, 0.016 * S, 2, 2.5),
            matTrim
        ));
        batteryPod.position.set(0, -0.012 * S, -L.rBarrel - 0.030 * S);
        loupeTiltGroup.add(batteryPod);

        const batteryCap = makeMesh(
            'loupe_led_battery_cap',
            makeLatheProfile([
                [0, 0], [0.030 * S, 0], [0.030 * S, 0.020 * S], [0.024 * S, 0.026 * S], [0, 0.026 * S]
            ], 12),
            matMetal
        );
        batteryCap.rotation.x = -Math.PI * 0.5;
        batteryCap.position.set(0, -0.012 * S, -L.rBarrel - 0.068 * S);
        loupeTiltGroup.add(batteryCap);

        const modeSwitch = makeMesh(
            'loupe_led_mode_switch',
            makeRoundedBox(0.038 * S, 0.024 * S, 0.022 * S, 0.005 * S, 2, 2.2),
            matLed,
            false
        );
        modeSwitch.position.set(0, L.barrelHalfH * 0.48, -L.rBarrel - 0.034 * S);
        loupeTiltGroup.add(modeSwitch);
    }

    // 6. Articulated Teardrop Swing-Out Protective Case (Zeroed Rest Pose)
    const casePivot = markNamedPart(mountPivotAtLocal('case_pivot', loupeTiltGroup, [L.hingeX, 0, 0], {
        role: 'hinge_case', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-175, 0] }
    }));
    const caseOffset = makeOffsetGroup(casePivot, 'case_offset', [0, -L.openAngleRad, 0]);

    const teardropPts = [];
    const alpha = Math.acos(clamp((L.rCaseTip - L.rHingeBoss) / L.hingeX, -0.95, 0.95, 0.45));
    const tipSegs = 14;
    for (let i = 0; i <= tipSegs; i++) {
        const a = alpha + (i / tipSegs) * (Math.PI * 2 - 2 * alpha);
        teardropPts.push([-L.hingeX + Math.cos(a) * L.rCaseTip, Math.sin(a) * L.rCaseTip]);
    }
    const hingeSegs = 10;
    for (let i = 0; i <= hingeSegs; i++) {
        const a = -alpha + (i / hingeSegs) * (2 * alpha);
        teardropPts.push([Math.cos(a) * L.rHingeBoss, Math.sin(a) * L.rHingeBoss]);
    }

    const plateGeo = makeBeveledExtrude(teardropPts, L.casePlateT, 0.007 * S, {
        axis: 'y', bevelSegments: 2, smoothBevel: true
    });
    const caseTopPlate = markNamedPart(makeMesh('loupe_case_plate_top', plateGeo, matMetal));
    caseTopPlate.position.set(0, L.caseHalfH, 0);
    const caseBotPlate = markNamedPart(makeMesh('loupe_case_plate_bot', plateGeo, matMetal));
    caseBotPlate.position.set(0, -L.caseHalfH, 0);
    caseOffset.add(caseTopPlate, caseBotPlate);
    plateGeo.dispose();

    const spineWall = markNamedPart(makeMesh(
        'loupe_case_spine_wall',
        makeRoundedBox(0.036 * S, L.caseHalfH * 2.0 + 0.012 * S, 0.115 * S, 0.010 * S, 2, 2.4),
        matBarrel
    ));
    spineWall.position.set(L.rHingeBoss - 0.014 * S, 0, 0);
    caseOffset.add(spineWall);

    const medSize = L.rCaseTip * 1.18;
    const uMedOffset = (-L.hingeX + L.rCaseTip - L.rHingeBoss) * 0.5;
    mountSurfaceDecal('loupe_case_medallion', caseTopPlate, matMedallion, [medSize, medSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S,
        offsetUV: [uMedOffset, 0], parent: caseOffset
    });

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const rivet = makeMesh(`loupe_case_rivet_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
        rivet.position.set(-L.hingeX * 0.42, L.caseHalfH + L.casePlateT * 0.5 + 0.004 * S, sz * (L.rCaseTip * 0.52));
        caseOffset.add(rivet);
    }
    rivetGeo.dispose();

    // 7. Sockets & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.loupeY + L.rBarrel + 0.22 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addSocket('gem_slot', animGroup, [L.gemWellX, L.trayTopY + 0.045 * S, L.gemWellZ], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(plinthGroup, { name: 'col_loupe_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(loupeTiltGroup, { name: 'col_loupe_optical', type: 'box', parentNode: animGroup, layer: 'prop' });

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
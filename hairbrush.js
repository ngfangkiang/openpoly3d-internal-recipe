// Asset: hairbrush | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'hairbrush',
    name: 'Artisan Paddle Hairbrush',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_display', 'handheld_grooming'],
    sceneTags: ['hairbrush', 'grooming', 'beauty', 'ecommerce', 'product', 'artisan', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'blush_ceramic', 'obsidian_rose'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        paddleWidth: { type: 'number', group: 'proportion', default: 0.38, min: 0.30, max: 0.48, step: 0.02 },
        bristleRows: { type: 'integer', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        hasStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Walnut & Brass Salon',
            values: { colorway: 'walnut_brass', accentColor: '', paddleWidth: 0.38, bristleRows: 7, hasStand: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Travel Ceramic',
            values: { colorway: 'blush_ceramic', accentColor: '', paddleWidth: 0.30, bristleRows: 5, hasStand: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Obsidian Paddle',
            values: { colorway: 'obsidian_rose', accentColor: '', paddleWidth: 0.48, bristleRows: 9, hasStand: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Ionic Display',
            values: { colorway: 'obsidian_rose', accentColor: '#00E5FF', paddleWidth: 0.40, bristleRows: 7, hasStand: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Blush Handheld',
            values: { colorway: 'blush_ceramic', accentColor: '#FF9E2C', paddleWidth: 0.44, bristleRows: 5, hasStand: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['vanity_hand_mirror', 'ionic_hair_dryer', 'artisan_comb_set', 'perfume_atomizer_bottle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'blush_ceramic', 'obsidian_rose'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const paddleWidth = clamp(options.paddleWidth, 0.30, 0.48, 0.38);
    const bristleRows = clampInt(options.bristleRows, 5, 9, 7);
    const hasStand = options.hasStand !== undefined ? Boolean(options.hasStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, paddleWidth, bristleRows, hasStand, nightMode, scale: S });

    const PALETTES = {
        walnut_brass: {
            body: '#8B5A32', cushion: '#2E2B29', metal: '#D4A24C',
            bristle: '#E7D1B1', plinth: '#36322F', glow: '#FF9E2C', micro: 'wood'
        },
        blush_ceramic: {
            body: '#F0C6C4', cushion: '#5A4A4F', metal: '#D8B192',
            bristle: '#FFF5EB', plinth: '#E6DFDA', glow: '#FF70A6', micro: 'leather'
        },
        obsidian_rose: {
            body: '#2C313A', cushion: '#1E2128', metal: '#D48A78',
            bristle: '#C6CCD4', plinth: '#23272F', glow: '#00E5FF', micro: 'carbon_weave'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthH: 0.14 * S,
        rPlinth: 0.25 * S,
        cradleH: 0.11 * S,
        rCradle: 0.082 * S,
        brushBaseY: hasStand ? 0.115 * S : 0,
        handleH: 0.46 * S,
        rHandleBase: 0.044 * S,
        rHandleWaist: 0.032 * S,
        rHandleBelly: 0.052 * S,
        rNeck: 0.038 * S,
        paddleW: paddleWidth * S,
        paddleH: 0.56 * S,
        paddleD: 0.092 * S,
        bristleLen: 0.088 * S,
        rBristleBase: 0.0068 * S,
        rBristleTip: 0.0115 * S,
        rMedallion: 0.072 * S,
        bristleRows,
        hasStand: hasStand ? 1 : 0
    });

    const matBody = makeMat('mat_brush_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.04,
        hdrClearcoat: 0.58, hdrClearcoatRoughness: 0.18,
        microKind: pal.micro, weathering: 'subtle'
    });
    const matCushion = makeMat('mat_brush_cushion', 'secondary_trim', {
        color: pal.cushion, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_brush_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBristle = makeMat('mat_brush_bristle', 'wood_natural', {
        color: pal.bristle, roughness: 0.52, metalness: 0.02
    });
    const matPlinth = makeMat('mat_brush_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'stone'
    });
    const matGlow = makeMat('mat_brush_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_brush_body) matByName.mat_brush_body.color.set(p.body);
        if (matByName.mat_brush_cushion) matByName.mat_brush_cushion.color.set(p.cushion);
        if (matByName.mat_brush_metal) matByName.mat_brush_metal.color.set(p.metal);
        if (matByName.mat_brush_bristle) matByName.mat_brush_bristle.color.set(p.bristle);
        if (matByName.mat_brush_plinth) matByName.mat_brush_plinth.color.set(p.plinth);
        if (matByName.mat_brush_glow) {
            matByName.mat_brush_glow.color.set(g);
            setDayEmissive(matByName.mat_brush_glow, g, 0.30);
            setNightEmissive(matByName.mat_brush_glow, g, 1.55);
        }
    });

    const brushGroup = markNamedPart(K.makeGroup('hairbrush_body_group'));
    animGroup.add(brushGroup);

    const handlePts = [
        [0, 0],
        [L.rHandleBase * 0.72, 0.005 * S],
        [L.rHandleBase, 0.025 * S],
        [L.rHandleBase * 1.06, 0.065 * S],
        [L.rHandleBelly, 0.165 * S],
        [L.rHandleBelly * 0.96, 0.255 * S],
        [L.rHandleWaist, 0.345 * S],
        [L.rNeck * 0.96, 0.415 * S],
        [L.rNeck * 1.25, L.handleH],
        [0, L.handleH]
    ];
    const handleMesh = markNamedPart(makeMesh('brush_handle', makeLatheProfile(handlePts, 20, [1.0, 1.0, 0.84], 32), matBody));
    handleMesh.position.set(0, L.brushBaseY, 0);
    brushGroup.add(handleMesh);

    const pommelPts = [
        [0, 0],
        [L.rHandleBase * 0.80, 0.002 * S],
        [L.rHandleBase * 1.03, 0.018 * S],
        [L.rHandleBase * 0.98, 0.032 * S],
        [0, 0.032 * S]
    ];
    const pommelCap = markNamedPart(makeMesh('brush_pommel_cap', makeLatheProfile(pommelPts, 20, [1.0, 1.0, 0.84], 28), matMetal));
    pommelCap.position.set(0, L.brushBaseY - 0.004 * S, 0);
    brushGroup.add(pommelCap);

    const lanyardRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 16);
    const lanyardRing = makeMesh('brush_lanyard_ring', lanyardRingGeo, matMetal);
    lanyardRing.position.set(0, L.brushBaseY + 0.048 * S, -L.rHandleBase * 0.80);
    lanyardRing.rotation.y = Math.PI * 0.5;
    brushGroup.add(lanyardRing);
    lanyardRingGeo.dispose();

    const gripBandGeo = new THREE.TorusGeometry(L.rHandleBelly * 0.99, 0.0065 * S, 8, 22);
    for (const [idx, frac] of [0.34, 0.54].entries()) {
        const band = makeMesh(`brush_grip_band_${idx + 1}`, gripBandGeo, matCushion);
        band.position.set(0, L.brushBaseY + L.handleH * frac, 0);
        band.rotation.x = Math.PI * 0.5;
        band.scale.set(1.0, 0.85, 1.0);
        brushGroup.add(band);
    }
    gripBandGeo.dispose();

    const neckY = L.brushBaseY + L.handleH;
    const bolsterPts = [
        [0, 0],
        [L.rNeck * 1.18, 0.004 * S],
        [L.rNeck * 1.38, 0.022 * S],
        [L.rNeck * 1.44, 0.046 * S],
        [L.rNeck * 1.32, 0.062 * S],
        [0, 0.062 * S]
    ];
    const neckBolster = markNamedPart(makeMesh('brush_neck_bolster', makeLatheProfile(bolsterPts, 20, [1.05, 1.0, 0.86], 28), matMetal));
    neckBolster.position.set(0, neckY - 0.028 * S, 0);
    brushGroup.add(neckBolster);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', brushGroup, [0, neckY + 0.012 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ionicRingGeo = new THREE.TorusGeometry(L.rNeck * 1.43, 0.0065 * S, 8, 22);
    const ionicRing = makeMesh('brush_ionic_collar_led', ionicRingGeo, matGlow, false);
    ionicRing.rotation.x = Math.PI * 0.5;
    ionicRing.scale.set(1.05, 0.86, 1.0);
    corePivot.add(ionicRing);
    ionicRingGeo.dispose();

    const paddleY = neckY + L.paddleH * 0.47;
    const paddlePts = [];
    const cushionPts = [];
    const trimLoopPts = [];
    const segN = 24;
    for (let i = 0; i < segN; i++) {
        const ang = (i / segN) * Math.PI * 2;
        const cs = Math.cos(ang);
        const sn = Math.sin(ang);
        const widthTaper = 1.0 + 0.09 * sn;
        const px = cs * (L.paddleW * 0.5) * widthTaper;
        const py = sn * (L.paddleH * 0.5);
        paddlePts.push([px, py]);
        cushionPts.push([px * 0.84, py * 0.86]);
        trimLoopPts.push([px * 0.99, paddleY + py * 0.99, 0.008 * S]);
    }

    const paddleGeo = makeBeveledExtrude(paddlePts, L.paddleD, 0.022 * S, {
        axis: 'z', bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.14
    });
    const paddleMesh = markNamedPart(makeMesh('brush_paddle_body', paddleGeo, matBody));
    paddleMesh.position.set(0, paddleY, 0);
    brushGroup.add(paddleMesh);

    const trimTubeGeo = makeTaperedTube(trimLoopPts, 0.0075 * S, 28, 8, { closed: true, profile: 'd_trim' });
    const trimBand = markNamedPart(makeMesh('brush_paddle_trim_band', trimTubeGeo, matMetal));
    brushGroup.add(trimBand);

    const backSpineGeo = makeSmoothBlob(1.0, {
        wSeg: 18, hSeg: 14, amp: 0.012, freq: 2.2,
        scaleX: L.paddleW * 0.42, scaleY: L.paddleH * 0.44, scaleZ: 0.036 * S, seed: 17
    });
    const backSpine = markNamedPart(makeMesh('brush_back_ergo_spine', backSpineGeo, matBody));
    backSpine.position.set(0, paddleY, -L.paddleD * 0.40);
    brushGroup.add(backSpine);

    const bezelPts = [
        [0, 0],
        [L.rMedallion * 1.06, 0.002 * S],
        [L.rMedallion * 1.06, 0.016 * S],
        [L.rMedallion * 0.94, 0.022 * S],
        [0, 0.022 * S]
    ];
    const backMedallion = markNamedPart(makeMesh('brush_back_medallion', makeLatheProfile(bezelPts, 20, null, 28), matMetal));
    backMedallion.rotation.x = -Math.PI * 0.5;
    backMedallion.position.set(0, paddleY + 0.015 * S, -L.paddleD * 0.5 - 0.016 * S);
    brushGroup.add(backMedallion);

    const matMonogram = makeCanvasDecal('mat_brush_monogram', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D1B1A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 78px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OP', w * 0.5, h * 0.47, w * 0.58);
        ctx2d.fillStyle = pal.metal;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('SALON', w * 0.5, h * 0.72, w * 0.52);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('brush_back_monogram_decal', backMedallion, matMonogram, [L.rMedallion * 1.68, L.rMedallion * 1.68], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: brushGroup
    });

    const cushionBaseGeo = makeBeveledExtrude(cushionPts, 0.028 * S, 0.008 * S, {
        axis: 'z', bevelSegments: 2, smoothBevel: true
    });
    const cushionBase = markNamedPart(makeMesh('brush_cushion_bed', cushionBaseGeo, matCushion));
    cushionBase.position.set(0, paddleY, L.paddleD * 0.5 - 0.002 * S);
    brushGroup.add(cushionBase);

    const cushionDomeGeo = makeSmoothBlob(1.0, {
        wSeg: 18, hSeg: 14, amp: 0.006, freq: 2.0,
        scaleX: L.paddleW * 0.39, scaleY: L.paddleH * 0.40, scaleZ: 0.024 * S, seed: 31
    });
    const cushionDome = makeMesh('brush_cushion_pillow', cushionDomeGeo, matCushion);
    cushionDome.position.set(0, paddleY, L.paddleD * 0.5 + 0.010 * S);
    brushGroup.add(cushionDome);

    const ventRingGeo = new THREE.TorusGeometry(0.011 * S, 0.003 * S, 6, 14);
    const ventRing = makeMesh('brush_air_vent_grommet', ventRingGeo, matMetal);
    ventRing.position.set(0, paddleY - L.paddleH * 0.34, L.paddleD * 0.5 + 0.024 * S);
    brushGroup.add(ventRing);
    ventRingGeo.dispose();

    const emitterGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const ionicEmitter = makeMesh('brush_ionic_emitter_gem', emitterGeo, matGlow, false);
    ionicEmitter.position.set(0, paddleY + L.paddleH * 0.43, L.paddleD * 0.5 + 0.012 * S);
    brushGroup.add(ionicEmitter);
    emitterGeo.dispose();

    const bristlePts = [
        [0, 0],
        [L.rBristleBase, 0.002 * S],
        [L.rBristleBase * 0.82, L.bristleLen * 0.58],
        [L.rBristleBase * 0.58, L.bristleLen * 0.84],
        [L.rBristleTip, L.bristleLen * 0.91],
        [L.rBristleTip * 0.88, L.bristleLen * 0.98],
        [0, L.bristleLen]
    ];
    const bristleGeo = makeLatheProfile(bristlePts, 6, null, 45);
    const halfRx = L.paddleW * 0.35;
    const halfRy = L.paddleH * 0.36;
    const stepY = (halfRy * 1.72) / Math.max(1, bristleRows - 1);
    const colStep = stepY * 0.94;
    let bIdx = 0;

    for (let row = 0; row < bristleRows; row++) {
        const yOff = -halfRy * 0.82 + row * stepY;
        const ny = yOff / halfRy;
        const rowHalfSpan = halfRx * Math.sqrt(Math.max(0.05, 1 - ny * ny * 0.92));
        const stagger = (row % 2) * (colStep * 0.5);
        const maxCols = Math.max(1, Math.floor((rowHalfSpan * 2) / colStep));

        for (let c = -maxCols; c <= maxCols; c++) {
            const xOff = c * colStep + stagger - (row % 2 ? colStep * 0.5 : 0);
            const nx = xOff / halfRx;
            if (nx * nx + ny * ny > 0.88) continue;
            if (Math.abs(xOff) < 0.022 * S && yOff < -halfRy * 0.68) continue;

            const domeLift = 0.020 * S * Math.max(0, 1 - (nx * nx + ny * ny));
            const bz = L.paddleD * 0.5 + 0.004 * S + domeLift;
            const pin = makeMesh(`brush_bristle_${++bIdx}`, bristleGeo, matBristle);
            pin.position.set(xOff, paddleY + yOff, bz);
            pin.rotation.set(Math.PI * 0.5 - ny * 0.10, nx * 0.12, 0);
            brushGroup.add(pin);
        }
    }
    bristleGeo.dispose();

    if (hasStand) {
        const standGroup = markNamedPart(K.makeGroup('vanity_stand_group'));
        animGroup.add(standGroup);

        const plinthPts = [
            [0, 0],
            [L.rPlinth * 0.96, 0.004 * S],
            [L.rPlinth, 0.024 * S],
            [L.rPlinth * 0.94, L.plinthH * 0.78],
            [L.rPlinth * 0.82, L.plinthH],
            [0, L.plinthH]
        ];
        const plinth = markNamedPart(makeMesh('stand_vanity_plinth', makeLatheProfile(plinthPts, 24, [1.08, 1.0, 0.94], 32), matPlinth));
        plinth.position.set(0, 0.014 * S, 0);
        standGroup.add(plinth);

        const footGeo = makeRoundedBox(0.068 * S, 0.024 * S, 0.068 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const [fIdx, ang] of [0.25, 0.75, 1.25, 1.75].entries()) {
            const rad = ang * Math.PI;
            const foot = makeMesh(`stand_foot_${fIdx + 1}`, footGeo, matMetal);
            foot.position.set(Math.cos(rad) * L.rPlinth * 0.76, 0.012 * S, Math.sin(rad) * L.rPlinth * 0.66);
            standGroup.add(foot);
        }
        footGeo.dispose();

        const cradlePts = [
            [0, 0],
            [L.rCradle * 1.15, 0.004 * S],
            [L.rCradle * 1.06, L.cradleH * 0.45],
            [L.rCradle * 0.92, L.cradleH],
            [L.rCradle * 0.76, L.cradleH],
            [L.rCradle * 0.72, L.cradleH * 0.25],
            [0, L.cradleH * 0.25]
        ];
        const cradleCup = markNamedPart(makeMesh('stand_brass_cradle', makeLatheProfile(cradlePts, 20, [1.0, 1.0, 0.88], 26), matMetal));
        cradleCup.position.set(0, L.plinthH + 0.002 * S, 0);
        standGroup.add(cradleCup);

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', standGroup, [0, L.plinthH + 0.012 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const standLedGeo = new THREE.TorusGeometry(L.rPlinth * 0.84, 0.006 * S, 8, 28);
        const standLedRing = makeMesh('stand_turntable_accent_ring', standLedGeo, matGlow, false);
        standLedRing.rotation.x = Math.PI * 0.5;
        standLedRing.scale.set(1.08, 0.94, 1.0);
        ringPivot.add(standLedRing);
        standLedGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'stand_plaque_bezel',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.072 * S, 0.036 * S, 0.009 * S, 2, 2.55)),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.012 * S, [0, 0.006 * S, 0], standGroup);

        const matPlaque = makeCanvasDecal('mat_brush_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#14171D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.metal;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('ARTISAN PADDLE', w * 0.5, h * 0.40, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('IONIC CUSHION SERIES', w * 0.5, h * 0.72, w - 56);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('stand_plaque_face', plaqueHousing, matPlaque, [0.205 * S, 0.052 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: standGroup
        });

        addAutoCollider(standGroup, { name: 'col_stand_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    addSocket('label_anchor', animGroup, [0, paddleY + L.paddleH * 0.5 + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', animGroup, [0, L.brushBaseY + L.handleH * 0.45, 0], [0, 0, 0], { provides: 'tool' });
    addAutoCollider(brushGroup, { name: 'col_hairbrush_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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
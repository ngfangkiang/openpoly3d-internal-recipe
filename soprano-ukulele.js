// Asset: soprano_ukulele | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'soprano_ukulele',
    name: 'Soprano Ukulele',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_prop', 'display_stand'],
    sceneTags: ['ukulele', 'soprano', 'music', 'instrument', 'acoustic', 'wood', 'stage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'koa_honey', options: ['koa_honey', 'mahogany_sunburst', 'tropical_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyDepth: { type: 'number', group: 'proportion', default: 0.072, min: 0.056, max: 0.092, step: 0.008 },
        hasStand: { type: 'boolean', group: 'structure', default: true },
        hasClipTuner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hawaiian Koa Hero', values: { colorway: 'koa_honey', accentColor: '', bodyDepth: 0.072, hasStand: true, hasClipTuner: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slim Travel Soprano', values: { colorway: 'mahogany_sunburst', accentColor: '', bodyDepth: 0.056, hasStand: false, hasClipTuner: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Deep Concert Koa', values: { colorway: 'koa_honey', accentColor: '', bodyDepth: 0.092, hasStand: true, hasClipTuner: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Stage Night Tuner', values: { colorway: 'tropical_mint', accentColor: '#00E5FF', bodyDepth: 0.072, hasStand: true, hasClipTuner: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Mint Acoustic', values: { colorway: 'tropical_mint', accentColor: '#FF9E2C', bodyDepth: 0.064, hasStand: true, hasClipTuner: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['acoustic_guitar_stand', 'stage_condenser_mic', 'wooden_cajon_drum', 'vintage_combo_amp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLoftSurface, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['koa_honey', 'mahogany_sunburst', 'tropical_mint'], 'koa_honey');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyDepth = clamp(options.bodyDepth, 0.056, 0.092, 0.072);
    const hasStand = options.hasStand !== undefined ? Boolean(options.hasStand) : true;
    const hasClipTuner = options.hasClipTuner !== undefined ? Boolean(options.hasClipTuner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyDepth, hasStand, hasClipTuner, nightMode, scale: S });

    const PALETTES = {
        koa_honey: {
            rim: '#8F5628', top: '#C78642', back: '#7E4921',
            rosewood: '#3E2517', binding: '#F7ECD8', brass: '#D4A24C',
            pearl: '#FFF8EB', stand: '#6E4726', rubber: '#262A30', glow: '#3FB950'
        },
        mahogany_sunburst: {
            rim: '#5E2B19', top: '#A94F24', back: '#542415',
            rosewood: '#2F1B12', binding: '#F2DEC0', brass: '#D8A94E',
            pearl: '#FBF2E1', stand: '#4E311D', rubber: '#23262C', glow: '#FF9E2C'
        },
        tropical_mint: {
            rim: '#3A8B7C', top: '#6BC2B0', back: '#347D70',
            rosewood: '#4A3122', binding: '#FFF6E5', brass: '#E0B65A',
            pearl: '#FFFFFF', stand: '#C8A476', rubber: '#2B323A', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.koa_honey;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        bodyH: 0.300 * S,
        bodyHalfH: 0.150 * S,
        bodyD: bodyDepth * S,
        rLow: 0.114 * S,
        rHole: 0.036 * S,
        neckLen: 0.215 * S,
        neckWBot: 0.044 * S,
        neckWTop: 0.036 * S,
        neckThick: 0.022 * S,
        fretboardThick: 0.007 * S,
        headH: 0.105 * S,
        headW: 0.068 * S,
        headD: 0.016 * S,
        bridgeW: 0.088 * S,
        bridgeH: 0.022 * S,
        bridgeD: 0.011 * S,
        standLiftY: hasStand ? 0.068 * S : 0.0,
        tiltX: hasStand ? -0.17 : 0.0,
        smooth: roleProfile.smoothness
    });

    const matRim = makeMat('mat_uku_rim', 'wood_natural', {
        color: pal.rim, roughness: 0.64, metalness: 0.02, hdrClearcoat: 0.35
    });
    const matTop = makeMat('mat_uku_top', 'primary_surface', {
        color: pal.top, roughness: 0.56, metalness: 0.02, microKind: 'wood', hdrClearcoat: 0.42
    });
    const matBack = makeMat('mat_uku_back', 'wood_natural', {
        color: pal.back, roughness: 0.62, metalness: 0.02, hdrClearcoat: 0.35
    });
    const matRosewood = makeMat('mat_uku_rosewood', 'secondary_trim', {
        color: pal.rosewood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matBinding = makeMat('mat_uku_binding', 'cloth_accent', {
        color: pal.binding, roughness: 0.36, metalness: 0.04
    });
    const matBrass = makeMat('mat_uku_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPearl = makeMat('mat_uku_pearl', 'primary_surface', {
        color: pal.pearl, roughness: 0.16, metalness: 0.08, hdrClearcoat: 0.72
    });
    const matString = makeMat('mat_uku_string', 'metal_hardware', {
        color: '#EEF3F7', roughness: 0.28, metalness: 0.22, hdrMetalness: 0.55
    });
    const matStand = makeMat('mat_uku_stand', 'wood_natural', {
        color: pal.stand, roughness: 0.74, metalness: 0.02
    });
    const matRubber = makeMat('mat_uku_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matVoid = makeMat('mat_uku_void', 'secondary_trim', {
        color: '#1A110C', roughness: 0.92, metalness: 0.0
    });
    const matGlow = makeMat('mat_uku_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.koa_honey;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_uku_rim) matByName.mat_uku_rim.color.set(p.rim);
        if (matByName.mat_uku_top) matByName.mat_uku_top.color.set(p.top);
        if (matByName.mat_uku_back) matByName.mat_uku_back.color.set(p.back);
        if (matByName.mat_uku_rosewood) matByName.mat_uku_rosewood.color.set(p.rosewood);
        if (matByName.mat_uku_binding) matByName.mat_uku_binding.color.set(p.binding);
        if (matByName.mat_uku_brass) matByName.mat_uku_brass.color.set(p.brass);
        if (matByName.mat_uku_stand) matByName.mat_uku_stand.color.set(p.stand);
        if (matByName.mat_uku_glow) {
            matByName.mat_uku_glow.color.set(g);
            setDayEmissive(matByName.mat_uku_glow, g, 0.35);
            setNightEmissive(matByName.mat_uku_glow, g, 1.50);
        }
    });

    const makeFigure8Points = (scaleXY, segs) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const th = (i / segs) * Math.PI * 2;
            const ny = -Math.cos(th);
            const tUp = (ny + 1) * 0.5;
            const base = Math.pow(Math.sqrt(Math.max(0, 1 - ny * ny)), 0.86);
            const wBase = L.rLow * (1 - tUp * 0.24);
            const pinch = 1 - 0.30 * Math.exp(-Math.pow((ny - 0.16) / 0.30, 2));
            const x = Math.sin(th) * base * wBase * pinch * scaleXY;
            const y = ny * L.bodyHalfH * scaleXY;
            pts.push([x, y]);
        }
        return pts;
    };

    const ukuGroup = makeGroup('ukulele_assembly');
    ukuGroup.position.set(0, L.standLiftY + L.bodyHalfH, 0);
    ukuGroup.rotation.set(L.tiltX, 0, 0);
    animGroup.add(ukuGroup);

    const rimPts = makeFigure8Points(1.0, 36);
    const bodyRim = markNamedPart(makeMesh(
        'uku_body_rim',
        makeBeveledExtrude(rimPts, L.bodyD, 0.006 * S, { axis: 'z', bevelSegments: 3, cornerRadius: 0.004 * S }),
        matRim
    ));
    ukuGroup.add(bodyRim);

    const platePts = makeFigure8Points(0.955, 36);
    const topPlateThick = 0.010 * S;
    const topPlateZ = L.bodyD * 0.5 + 0.002 * S;
    const topPlate = markNamedPart(makeMesh(
        'uku_soundboard_top',
        makeBeveledExtrude(platePts, topPlateThick, 0.003 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.003 * S }),
        matTop
    ));
    topPlate.position.set(0, 0, topPlateZ);

    const backPlate = markNamedPart(makeMesh(
        'uku_soundboard_back',
        makeBeveledExtrude(platePts, topPlateThick, 0.003 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.003 * S }),
        matBack
    ));
    backPlate.position.set(0, 0, -topPlateZ);
    ukuGroup.add(topPlate, backPlate);

    const topFaceZ = topPlateZ + topPlateThick * 0.5 + 0.003 * S;
    const backFaceZ = -(topPlateZ + topPlateThick * 0.5 + 0.003 * S);

    const holeY = 0.042 * S;
    const holeVoidGeo = new THREE.CylinderGeometry(L.rHole, L.rHole, 0.006 * S, 24);
    holeVoidGeo.rotateX(Math.PI * 0.5);
    const holeVoid = markNamedPart(makeMesh('uku_soundhole_void', holeVoidGeo, matVoid, false));
    holeVoid.position.set(0, holeY, topFaceZ + 0.001 * S);
    ukuGroup.add(holeVoid);

    const rosetteGeo = new THREE.TorusGeometry(L.rHole + 0.0035 * S, 0.0045 * S, 8, 28);
    rosetteGeo.scale(1, 1, 0.55);
    const rosette = markNamedPart(makeMesh('uku_rosette_ring', rosetteGeo, matPearl));
    rosette.position.set(0, holeY, topFaceZ + 0.003 * S);
    ukuGroup.add(rosette);

    const rosetteOuterGeo = new THREE.TorusGeometry(L.rHole + 0.010 * S, 0.0022 * S, 8, 28);
    rosetteOuterGeo.scale(1, 1, 0.55);
    const rosetteOuter = makeMesh('uku_rosette_trim', rosetteOuterGeo, matBrass);
    rosetteOuter.position.set(0, holeY, topFaceZ + 0.0028 * S);
    ukuGroup.add(rosetteOuter);

    const matLabelDecal = makeCanvasDecal('mat_uku_luthier_label', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#18100B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#2A1B12';
        ctx2d.fillRect(0, h * 0.44, w, h * 0.12);
        ctx2d.fillStyle = '#F5E7CE';
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.34, h * 0.24, 0, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#9C6B3F';
        ctx2d.lineWidth = 4;
        ctx2d.stroke();
        ctx2d.fillStyle = '#4A2C16';
        ctx2d.font = 'bold 26px serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('KOA SOPRANO', w * 0.5, h * 0.48, w * 0.56);
        ctx2d.font = '18px sans-serif';
        ctx2d.fillText('HANDCRAFTED', w * 0.5, h * 0.62, w * 0.52);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.86, metalness: 0.0 });
    mountSurfaceDecal('uku_soundhole_label', holeVoid, matLabelDecal, [L.rHole * 1.76, L.rHole * 1.76], {
        face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: ukuGroup
    });

    const bridgeY = -0.068 * S;
    const bridge = markNamedPart(makeMesh(
        'uku_bridge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.bridgeH, L.bridgeD, 0.003 * S, 2, 2.5)),
        matRosewood
    ));
    bridge.position.set(0, bridgeY, topFaceZ + L.bridgeD * 0.5 - 0.003 * S);
    const saddleZ = topFaceZ + L.bridgeD + 0.002 * S;
    const saddle = markNamedPart(makeMesh(
        'uku_saddle',
        makeRoundedBox(L.bridgeW * 0.64, 0.005 * S, 0.007 * S, 0.0015 * S, 1, 2.5),
        matPearl
    ));
    saddle.position.set(0, bridgeY + 0.002 * S, saddleZ);
    ukuGroup.add(bridge, saddle);

    const endpinGeo = makeLatheProfile([[0, 0], [0.006 * S, 0], [0.006 * S, 0.005 * S], [0.0085 * S, 0.010 * S], [0.0075 * S, 0.015 * S], [0, 0.016 * S]], 10);
    const endpin = makeMesh('uku_strap_endpin', endpinGeo, matBrass);
    endpin.rotation.x = Math.PI;
    endpin.position.set(0, -L.bodyHalfH + 0.003 * S, 0);
    ukuGroup.add(endpin);
    endpinGeo.dispose();

    const pickupLed = makeMesh('uku_pickup_led', new THREE.SphereGeometry(0.0045 * S, 8, 6), matGlow, false);
    pickupLed.position.set(L.rLow * 0.52, 0.095 * S, topFaceZ + 0.001 * S);
    ukuGroup.add(pickupLed);

    const neckBotY = L.bodyHalfH - 0.022 * S;
    const nutY = L.bodyHalfH + L.neckLen;
    const neckFrontZ = topFaceZ - 0.002 * S;
    const dProf = [];
    const dSegs = 12;
    for (let i = 0; i < dSegs; i++) {
        const th = (i / dSegs) * Math.PI * 2;
        const u = Math.cos(th);
        const vRaw = Math.sin(th);
        const v = vRaw > 0 ? 0.0 : vRaw;
        dProf.push([u, v]);
    }
    const neckGeo = makeLoftSurface(
        [[0, neckBotY, neckFrontZ], [0, (neckBotY + nutY) * 0.5, neckFrontZ], [0, nutY + 0.010 * S, neckFrontZ]],
        [
            { t: 0, profile: dProf, scaleX: L.neckWBot * 0.5, scaleY: L.neckThick * 1.15 },
            { t: 0.5, profile: dProf, scaleX: (L.neckWBot + L.neckWTop) * 0.25, scaleY: L.neckThick },
            { t: 1, profile: dProf, scaleX: L.neckWTop * 0.5, scaleY: L.neckThick * 0.92 }
        ],
        { tubularSeg: 10, radialSeg: dSegs, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const neckMesh = markNamedPart(makeMesh('uku_neck', neckGeo, matRim));
    ukuGroup.add(neckMesh);

    const heel = makeMesh(
        'uku_neck_heel',
        makeRoundedBox(L.neckWBot * 0.86, 0.046 * S, L.bodyD * 0.88, 0.010 * S, 2, 2.3),
        matRim
    );
    heel.position.set(0, L.bodyHalfH - 0.008 * S, -0.004 * S);
    ukuGroup.add(heel);

    const fbBotY = holeY + L.rHole + 0.012 * S;
    const fbLen = nutY - fbBotY;
    const fbCenterY = (fbBotY + nutY) * 0.5;
    const fbZ = topFaceZ + L.fretboardThick * 0.5;
    const fretboard = markNamedPart(makeMesh(
        'uku_fretboard',
        makeRoundedBox(L.neckWBot * 0.96, fbLen, L.fretboardThick, 0.002 * S, 2, 2.6, 0.84),
        matRosewood
    ));
    fretboard.position.set(0, fbCenterY, fbZ);
    ukuGroup.add(fretboard);

    const fbFrontZ = topFaceZ + L.fretboardThick;
    const nut = markNamedPart(makeMesh(
        'uku_nut',
        makeRoundedBox(L.neckWTop * 0.96, 0.006 * S, 0.008 * S, 0.0015 * S, 1, 2.5),
        matPearl
    ));
    nut.position.set(0, nutY + 0.001 * S, fbFrontZ + 0.002 * S);
    ukuGroup.add(nut);

    const scaleLen = nutY - bridgeY;
    const fretWireGeo = new THREE.CylinderGeometry(0.0014 * S, 0.0014 * S, 1.0, 6);
    fretWireGeo.rotateZ(Math.PI * 0.5);
    const dotGeo = new THREE.CylinderGeometry(0.0032 * S, 0.0032 * S, 0.002 * S, 10);
    dotGeo.rotateX(Math.PI * 0.5);
    const fretYs = [nutY];
    for (let f = 1; f <= 12; f++) {
        const fy = nutY - scaleLen * (1 - Math.pow(2, -f / 12));
        fretYs.push(fy);
        const tF = (fy - fbBotY) / fbLen;
        const fw = (L.neckWBot * (1 - tF) + L.neckWTop * tF) * 0.92;
        const fretMesh = makeMesh(`uku_fret_${f}`, fretWireGeo, matBrass, false);
        fretMesh.scale.set(fw, 1, 1);
        fretMesh.position.set(0, fy, fbFrontZ + 0.0008 * S);
        ukuGroup.add(fretMesh);
        if (f === 5 || f === 7 || f === 10) {
            const dot = makeMesh(`uku_inlay_dot_${f}`, dotGeo, matPearl, false);
            dot.position.set(0, (fretYs[f - 1] + fy) * 0.5, fbFrontZ + 0.0005 * S);
            ukuGroup.add(dot);
        }
    }
    fretWireGeo.dispose();
    dotGeo.dispose();

    const headGroup = makeGroup('uku_headstock_group');
    headGroup.position.set(0, nutY, neckFrontZ - 0.004 * S);
    headGroup.rotation.set(-0.15, 0, 0);
    ukuGroup.add(headGroup);

    const hw = L.headW * 0.5;
    const hh = L.headH;
    const nw = L.neckWTop * 0.48;
    const headPts = [
        [-nw, -0.008 * S], [nw, -0.008 * S],
        [hw * 0.92, hh * 0.28], [hw, hh * 0.88],
        [hw * 0.45, hh * 0.94], [0, hh * 1.04],
        [-hw * 0.45, hh * 0.94], [-hw, hh * 0.88],
        [-hw * 0.92, hh * 0.28]
    ];
    const headstock = markNamedPart(makeMesh(
        'uku_headstock',
        makeBeveledExtrude(headPts, L.headD, 0.003 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.004 * S }),
        matRim
    ));
    headGroup.add(headstock);

    const logoInlay = makeMesh('uku_headstock_inlay', makeRoundedBox(0.018 * S, 0.008 * S, 0.003 * S, 0.002 * S, 1, 2.5), matPearl, false);
    logoInlay.position.set(0, hh * 0.82, L.headD * 0.5 + 0.0025 * S);
    headGroup.add(logoInlay);

    const postGeo = makeLatheProfile([[0, 0], [0.0055 * S, 0], [0.0055 * S, 0.003 * S], [0.0032 * S, 0.003 * S], [0.0032 * S, 0.015 * S], [0, 0.016 * S]], 8);
    postGeo.rotateX(Math.PI * 0.5);
    const gearGeo = makeRoundedBox(0.014 * S, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.5);
    const shaftGeo = new THREE.CylinderGeometry(0.0022 * S, 0.0022 * S, 0.022 * S, 6);
    shaftGeo.rotateZ(Math.PI * 0.5);
    const knobGeo = makeRoundedBox(0.008 * S, 0.018 * S, 0.014 * S, 0.004 * S, 2, 2.3);

    const pegDefs = [
        { idx: 1, sgn: -1, y: hh * 0.34, x: -hw * 0.54 },
        { idx: 2, sgn: -1, y: hh * 0.72, x: -hw * 0.56 },
        { idx: 3, sgn: 1, y: hh * 0.72, x: hw * 0.56 },
        { idx: 4, sgn: 1, y: hh * 0.34, x: hw * 0.54 }
    ];
    const postAnchorsInUku = [];
    for (const p of pegDefs) {
        const post = makeMesh(`uku_tuner_post_${p.idx}`, postGeo, matBrass);
        post.position.set(p.x, p.y, L.headD * 0.5 + 0.001 * S);
        const gear = makeMesh(`uku_tuner_gear_${p.idx}`, gearGeo, matBrass);
        gear.position.set(p.x, p.y, -L.headD * 0.5 - 0.004 * S);
        const shaft = makeMesh(`uku_tuner_shaft_${p.idx}`, shaftGeo, matBrass);
        shaft.position.set(p.sgn * (hw + 0.004 * S), p.y, -L.headD * 0.5 - 0.004 * S);
        const knob = markNamedPart(makeMesh(`uku_tuner_knob_${p.idx}`, knobGeo, matPearl));
        knob.position.set(p.sgn * (hw + 0.018 * S), p.y, -L.headD * 0.5 - 0.004 * S);
        headGroup.add(post, gear, shaft, knob);

        const localPost = new THREE.Vector3(p.x, p.y, L.headD * 0.5 + 0.011 * S);
        localPost.applyAxisAngle(new THREE.Vector3(1, 0, 0), -0.15);
        localPost.add(headGroup.position);
        postAnchorsInUku.push([localPost.x, localPost.y, localPost.z]);
    }
    postGeo.dispose();
    gearGeo.dispose();
    shaftGeo.dispose();
    knobGeo.dispose();

    const pinGeo = new THREE.SphereGeometry(0.0028 * S, 6, 6);
    const bridgeSpanX = 0.036 * S;
    const nutSpanX = 0.025 * S;
    const strZBridge = saddleZ + 0.0038 * S;
    const strZNut = fbFrontZ + 0.0062 * S;
    for (let i = 0; i < 4; i++) {
        const frac = (i / 3) - 0.5;
        const xb = frac * bridgeSpanX;
        const xn = frac * nutSpanX;
        const rStr = (0.0010 + (i === 1 ? 0.0003 : 0)) * S;
        makeStrutBetween(
            `uku_string_main_${i + 1}`,
            [xb, bridgeY + 0.002 * S, strZBridge],
            [xn, nutY + 0.001 * S, strZNut],
            rStr, matString, { parent: ukuGroup, embed: 0.001 * S, radialSeg: 6, shadow: false }
        );
        makeStrutBetween(
            `uku_string_head_${i + 1}`,
            [xn, nutY + 0.001 * S, strZNut],
            postAnchorsInUku[i],
            rStr, matString, { parent: ukuGroup, embed: 0.001 * S, radialSeg: 6, shadow: false }
        );
        const pin = makeMesh(`uku_bridge_pin_${i + 1}`, pinGeo, matBrass, false);
        pin.position.set(xb, bridgeY - 0.005 * S, topFaceZ + L.bridgeD - 0.001 * S);
        ukuGroup.add(pin);
    }
    pinGeo.dispose();

    if (hasClipTuner) {
        const clampBox = markNamedPart(makeMesh('uku_tuner_clamp', makeRoundedBox(0.024 * S, 0.020 * S, L.headD + 0.016 * S, 0.004 * S, 2, 2.5), matRubber));
        clampBox.position.set(0, hh * 0.98, 0);
        const tunerArm = makeMesh('uku_tuner_arm', makeRoundedBox(0.012 * S, 0.022 * S, 0.012 * S, 0.003 * S, 1, 2.5), matRubber);
        tunerArm.position.set(0, hh * 0.98 + 0.016 * S, 0.006 * S);
        const screenHousing = markNamedPart(makeMesh('uku_tuner_housing', makeRoundedBox(0.052 * S, 0.032 * S, 0.014 * S, 0.005 * S, 2, 2.6), matRubber));
        screenHousing.position.set(0, hh * 0.98 + 0.036 * S, 0.010 * S);
        headGroup.add(clampBox, tunerArm, screenHousing);

        const matTunerScreen = makeCanvasDecal('mat_uku_tuner_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D131A';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(8, 8, w - 16, h - 16);
            ctx2d.fillStyle = '#334155';
            for (let t = 0; t < 7; t++) {
                ctx2d.fillRect(28 + t * 30, 24, 18, 22);
            }
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(118, 18, 20, 32);
            ctx2d.font = 'bold 54px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('C4', w * 0.34, h * 0.80, w * 0.45);
            ctx2d.fillStyle = '#E2E8F0';
            ctx2d.font = 'bold 26px monospace';
            ctx2d.fillText('440Hz', w * 0.72, h * 0.78, w * 0.42);
        }, {
            width: 256, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
        });
        mountSurfaceDecal('uku_tuner_oled', screenHousing, matTunerScreen, [0.044 * S, 0.024 * S], {
            face: '+z', surfaceOffset: 0.004 * S, parent: headGroup
        });
    }

    let standGroup = null;
    if (hasStand) {
        standGroup = makeGroup('uku_stand_group');
        animGroup.add(standGroup);
        const sTopY = 0.295 * S;
        const sHalfWTop = 0.056 * S;
        const sHalfWBot = 0.118 * S;
        const sFrontZ = 0.068 * S;
        const sRearZ = -0.145 * S;
        const sTopZ = -0.058 * S;
        const rLeg = 0.010 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `stand_leg_front_${tag}`,
                [sgn * sHalfWBot, 0.008 * S, sFrontZ],
                [sgn * sHalfWTop, sTopY, sTopZ],
                rLeg, matStand, { parent: standGroup, embed: 0.008 * S, radialSeg: 8 }
            );
            makeStrutBetween(
                `stand_leg_rear_${tag}`,
                [sgn * sHalfWBot, 0.008 * S, sRearZ],
                [sgn * sHalfWTop, sTopY, sTopZ],
                rLeg, matStand, { parent: standGroup, embed: 0.008 * S, radialSeg: 8 }
            );
            makeStrutBetween(
                `stand_side_brace_${tag}`,
                [sgn * (sHalfWBot * 0.88), 0.070 * S, sFrontZ * 0.65],
                [sgn * (sHalfWBot * 0.88), 0.070 * S, sRearZ * 0.72],
                0.007 * S, matStand, { parent: standGroup, embed: 0.008 * S, radialSeg: 8 }
            );
            const cradleArm = markNamedPart(makeMesh(
                `stand_cradle_arm_${tag}`,
                makeRoundedBox(0.022 * S, 0.020 * S, 0.110 * S, 0.006 * S, 2, 2.5),
                matRubber
            ));
            cradleArm.position.set(sgn * 0.072 * S, L.standLiftY - 0.006 * S, 0.036 * S);
            const cradleTip = makeMesh(
                `stand_cradle_tip_${tag}`,
                makeRoundedBox(0.022 * S, 0.030 * S, 0.018 * S, 0.006 * S, 2, 2.5),
                matRubber
            );
            cradleTip.position.set(sgn * 0.072 * S, L.standLiftY + 0.008 * S, 0.088 * S);
            const footF = makeMesh(`stand_foot_front_${tag}`, makeRoundedBox(0.026 * S, 0.016 * S, 0.028 * S, 0.006 * S, 1, 2.5), matRubber);
            footF.position.set(sgn * sHalfWBot, 0.008 * S, sFrontZ);
            const footR = makeMesh(`stand_foot_rear_${tag}`, makeRoundedBox(0.026 * S, 0.016 * S, 0.028 * S, 0.006 * S, 1, 2.5), matRubber);
            footR.position.set(sgn * sHalfWBot, 0.008 * S, sRearZ);
            standGroup.add(cradleArm, cradleTip, footF, footR);
        }

        const hingePin = makeMesh(
            'stand_hinge_pin',
            makeRoundedBox(sHalfWTop * 2.5, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.6),
            matBrass
        );
        hingePin.position.set(0, sTopY, sTopZ);

        const backPad = markNamedPart(makeMesh(
            'stand_backrest_pad',
            makeRoundedBox(0.115 * S, 0.032 * S, 0.022 * S, 0.008 * S, 2, 2.5),
            matRubber
        ));
        backPad.position.set(0, 0.255 * S, backFaceZ - 0.016 * S);

        const lowerCrossbar = makeMesh(
            'stand_lower_crossbar',
            makeRoundedBox(sHalfWBot * 1.85, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.6),
            matStand
        );
        lowerCrossbar.position.set(0, L.standLiftY - 0.006 * S, 0.004 * S);
        standGroup.add(hingePin, backPad, lowerCrossbar);
    }

    addSocket('grip', ukuGroup, [0, (neckBotY + nutY) * 0.5, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('vfx_origin', ukuGroup, [0, holeY, topFaceZ + 0.015 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(ukuGroup, { name: 'col_ukulele_body', type: 'box', parentNode: ukuGroup, layer: 'prop' });
    if (standGroup) {
        addAutoCollider(standGroup, { name: 'col_ukulele_stand', type: 'box', parentNode: standGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
// Asset: tambourine_jingles | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi bentwood tambourine with cupped brass jingle pairs, tacked calfskin head, ergonomic grip & optional stage ribbons.

export const meta = {
    id: 'tambourine_jingles',
    name: 'Tambourine with Jingles',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['percussion_instrument', 'stage_prop', 'surface_placement'],
    sceneTags: ['tambourine', 'jingles', 'percussion', 'music', 'stage', 'instrument', 'wood', 'brass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_maple', options: ['classic_maple', 'fiesta_crimson', 'midnight_stage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hoopDiameter: { type: 'number', group: 'proportion', default: 0.50, min: 0.40, max: 0.62, step: 0.02 },
        jingleRows: { type: 'select', group: 'structure', default: 'double', options: ['single', 'double'] },
        hasRibbons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Double-Row Maple Hero', values: { colorway: 'classic_maple', accentColor: '', hoopDiameter: 0.50, jingleRows: 'double', hasRibbons: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Single-Row', values: { colorway: 'classic_maple', accentColor: '', hoopDiameter: 0.40, jingleRows: 'single', hasRibbons: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Fiesta Concert', values: { colorway: 'fiesta_crimson', accentColor: '', hoopDiameter: 0.62, jingleRows: 'double', hasRibbons: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Stage Encore', values: { colorway: 'midnight_stage', accentColor: '#00E5FF', hoopDiameter: 0.52, jingleRows: 'double', hasRibbons: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Fiesta Single Ribbon', values: { colorway: 'fiesta_crimson', accentColor: '#FF9E2C', hoopDiameter: 0.48, jingleRows: 'single', hasRibbons: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['acoustic_stage_guitar', 'stage_microphone_stand', 'bongo_drum_pair', 'retro_stage_amplifier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_maple', 'fiesta_crimson', 'midnight_stage'], 'classic_maple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hoopDiameter = clamp(options.hoopDiameter, 0.40, 0.62, 0.50);
    const jingleRows = pick(options.jingleRows, ['single', 'double'], 'double');
    const hasRibbons = options.hasRibbons !== undefined ? Boolean(options.hasRibbons) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hoopDiameter, jingleRows, hasRibbons, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_maple: {
            wood: '#B07742', head: '#F5E8CE', brass: '#D8A648', steel: '#B8C4D0',
            grip: '#4A3122', trim: '#C93B4B', ribbonA: '#C93B4B', ribbonB: '#2F6FD6',
            ribbonC: '#E6A832', glow: '#FF9E2C', decalInk: '#6E4223', decalAccent: '#C93B4B'
        },
        fiesta_crimson: {
            wood: '#A62D3B', head: '#FFF3DC', brass: '#E2B24C', steel: '#C6D1DC',
            grip: '#2F262A', trim: '#E2B24C', ribbonA: '#E6A832', ribbonB: '#3B8C5A',
            ribbonC: '#FFF6E5', glow: '#FF9E2C', decalInk: '#8C2332', decalAccent: '#D8A648'
        },
        midnight_stage: {
            wood: '#2F3644', head: '#E6ECF5', brass: '#C9D4E0', steel: '#8B98A8',
            grip: '#1E222B', trim: '#2F6FD6', ribbonA: '#00B8D9', ribbonB: '#2F6FD6',
            ribbonC: '#D8A648', glow: '#00E5FF', decalInk: '#253147', decalAccent: '#2F6FD6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_maple;
    const glowHex = resolveHex(accentColor, pal.glow);
    const isDouble = jingleRows === 'double';

    const rOuter = (hoopDiameter * 0.5) * S;
    const wallThick = 0.026 * S;
    const hoopH = (isDouble ? 0.145 : 0.092) * S;

    const L = strictLayout({
        S,
        isDouble,
        hasRibbons,
        rOuter,
        rInner: rOuter - wallThick,
        rMid: rOuter - wallThick * 0.5,
        wallThick,
        hoopH,
        bevelLip: 0.006 * S,
        headThick: 0.014 * S,
        headTopY: hoopH + 0.007 * S,
        rZill: 0.032 * S,
        zillThick: 0.0045 * S,
        rPin: 0.0032 * S,
        bayW: 0.078 * S,
        bayH: 0.038 * S,
        bayD: wallThick + 0.008 * S,
        rTack: 0.0075 * S,
        gripArcHalfDeg: 28,
        bayCountPerRow: isDouble ? 7 : 8
    });

    const matWood = makeMat('mat_tambourine_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.02, microKind: 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matHead = makeMat('mat_tambourine_head', 'primary_surface', {
        color: pal.head, roughness: 0.78, metalness: 0.0, microKind: 'leather'
    });
    const matBrass = makeMat('mat_tambourine_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matSteel = makeMat('mat_tambourine_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_tambourine_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matTrim = makeMat('mat_tambourine_trim', 'cloth_accent', {
        color: pal.trim, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRibbonA = makeMat('mat_ribbon_a', 'cloth_accent', {
        color: pal.ribbonA, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRibbonB = makeMat('mat_ribbon_b', 'cloth_accent', {
        color: pal.ribbonB, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRibbonC = makeMat('mat_ribbon_c', 'cloth_accent', {
        color: pal.ribbonC, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_stage_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const headDecalMat = makeCanvasDecal('mat_drumhead_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.decalInk;
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.decalAccent;
        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.decalAccent;
        const rays = 16;
        for (let i = 0; i < rays; i++) {
            const a = (i / rays) * Math.PI * 2;
            const r0 = r * 0.48;
            const r1 = r * (i % 2 === 0 ? 0.78 : 0.64);
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a - 0.07) * r0, cy + Math.sin(a - 0.07) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.lineTo(cx + Math.cos(a + 0.07) * r0, cy + Math.sin(a + 0.07) * r0);
            ctx.closePath();
            ctx.fill();
        }

        ctx.fillStyle = pal.decalInk;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.40, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = pal.head;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.34, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = pal.decalInk;
        ctx.font = `bold ${Math.round(w * 0.082)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RHYTHM', cx, cy - h * 0.045, w * 0.52);
        ctx.fillStyle = pal.decalAccent;
        ctx.font = `bold ${Math.round(w * 0.056)}px sans-serif`;
        ctx.fillText('STAGE SERIES', cx, cy + h * 0.055, w * 0.50);
    }, { size: 512, clipCircle: true, transparent: true, roughness: 0.74, metalness: 0.02 });

    const plaqueDecalMat = makeCanvasDecal('mat_maker_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#3B2814';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#3B2814';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STAGE CRAFT', w * 0.5, h * 0.38, w * 0.78);
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('HAND-TUNED', w * 0.5, h * 0.68, w * 0.76);
    }, { width: 256, height: 128, transparent: true, roughness: 0.30, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_maple;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tambourine_wood) matByName.mat_tambourine_wood.color.set(p.wood);
        if (matByName.mat_tambourine_head) matByName.mat_tambourine_head.color.set(p.head);
        if (matByName.mat_tambourine_brass) matByName.mat_tambourine_brass.color.set(p.brass);
        if (matByName.mat_tambourine_steel) matByName.mat_tambourine_steel.color.set(p.steel);
        if (matByName.mat_tambourine_grip) matByName.mat_tambourine_grip.color.set(p.grip);
        if (matByName.mat_tambourine_trim) matByName.mat_tambourine_trim.color.set(p.trim);
        if (matByName.mat_ribbon_a) matByName.mat_ribbon_a.color.set(p.ribbonA);
        if (matByName.mat_ribbon_b) matByName.mat_ribbon_b.color.set(p.ribbonB);
        if (matByName.mat_ribbon_c) matByName.mat_ribbon_c.color.set(p.ribbonC);
        if (matByName.mat_stage_led) {
            matByName.mat_stage_led.color.set(g);
            setDayEmissive(matByName.mat_stage_led, g, 0.18);
            setNightEmissive(matByName.mat_stage_led, g, 1.55);
        }
    });

    const hoopSegs = lodSeg(32, 20);
    const hoopProfile = [
        [L.rOuter - L.bevelLip, 0],
        [L.rOuter, L.bevelLip],
        [L.rOuter, L.hoopH - L.bevelLip],
        [L.rOuter - L.bevelLip, L.hoopH],
        [L.rInner + L.bevelLip, L.hoopH],
        [L.rInner, L.hoopH - L.bevelLip],
        [L.rInner, L.bevelLip],
        [L.rInner + L.bevelLip, 0],
        [L.rOuter - L.bevelLip, 0]
    ];
    const hoopGeo = makeLatheProfile(hoopProfile, hoopSegs);
    const hoopMesh = markNamedPart(makeMesh('tambourine_hoop', hoopGeo, matWood));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const headBotY = L.hoopH - 0.008 * S;
    const headGeo = makeLatheProfile([
        [0, headBotY],
        [L.rInner + 0.008 * S, headBotY],
        [L.rOuter + 0.004 * S, headBotY + 0.004 * S],
        [L.rOuter + 0.004 * S, L.headTopY - 0.004 * S],
        [L.rOuter - 0.006 * S, L.headTopY],
        [L.rInner * 0.55, L.headTopY + 0.003 * S],
        [0, L.headTopY + 0.0045 * S]
    ], hoopSegs);
    const headMesh = markNamedPart(makeMesh('tambourine_drumhead', headGeo, matHead));
    animGroup.add(headMesh);
    headGeo.dispose();

    const decalDiam = L.rInner * 1.72;
    mountSurfaceDecal('drumhead_sunburst_decal', headMesh, headDecalMat, [decalDiam, decalDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const trimBandGeo = makeLatheProfile([
        [L.rOuter + 0.002 * S, L.hoopH - 0.022 * S],
        [L.rOuter + 0.009 * S, L.hoopH - 0.019 * S],
        [L.rOuter + 0.009 * S, L.hoopH - 0.002 * S],
        [L.rOuter + 0.002 * S, L.hoopH + 0.001 * S],
        [L.rOuter + 0.002 * S, L.hoopH - 0.022 * S]
    ], hoopSegs);
    const trimBand = markNamedPart(makeMesh('tambourine_trim_band', trimBandGeo, matTrim));
    animGroup.add(trimBand);
    trimBandGeo.dispose();

    const botRingGeo = makeLatheProfile([
        [L.rInner - 0.002 * S, 0.003 * S],
        [L.rOuter + 0.005 * S, 0.003 * S],
        [L.rOuter + 0.005 * S, 0.014 * S],
        [L.rInner - 0.002 * S, 0.014 * S],
        [L.rInner - 0.002 * S, 0.003 * S]
    ], hoopSegs);
    const botRing = markNamedPart(makeMesh('tambourine_bottom_guard', botRingGeo, matBrass));
    animGroup.add(botRing);
    botRingGeo.dispose();

    if (L.isDouble) {
        const midBandY = L.hoopH * 0.48;
        const midBandGeo = makeLatheProfile([
            [L.rOuter - 0.002 * S, midBandY - 0.007 * S],
            [L.rOuter + 0.006 * S, midBandY - 0.005 * S],
            [L.rOuter + 0.006 * S, midBandY + 0.005 * S],
            [L.rOuter - 0.002 * S, midBandY + 0.007 * S],
            [L.rOuter - 0.002 * S, midBandY - 0.007 * S]
        ], hoopSegs);
        const midBand = markNamedPart(makeMesh('tambourine_center_brass_band', midBandGeo, matBrass));
        animGroup.add(midBand);
        midBandGeo.dispose();
    }

    const tackCount = 12;
    const tackGeo = makeLatheProfile([
        [0, 0],
        [L.rTack, 0],
        [L.rTack * 0.92, L.rTack * 0.55],
        [L.rTack * 0.52, L.rTack * 0.92],
        [0, L.rTack]
    ], 8);
    const tackY = L.hoopH - 0.0105 * S;
    for (let i = 0; i < tackCount; i++) {
        const ang = (i / tackCount) * Math.PI * 2 + 0.14;
        const tack = makeMesh(`rim_tack_${i}`, tackGeo, matBrass);
        tack.position.set(Math.sin(ang) * (L.rOuter + 0.007 * S), tackY, Math.cos(ang) * (L.rOuter + 0.007 * S));
        tack.rotation.set(0, ang, 0);
        tack.rotateX(Math.PI * 0.5);
        animGroup.add(tack);
    }
    tackGeo.dispose();

    const zillGeo = makeLatheProfile([
        [0, 0],
        [L.rZill, 0.0012 * S],
        [L.rZill, L.zillThick * 0.55],
        [L.rZill * 0.48, L.zillThick * 0.95],
        [L.rZill * 0.24, L.zillThick * 1.45],
        [0, L.zillThick * 1.55]
    ], lodSeg(12, 8));
    const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, L.bayH + 0.008 * S, 6);
    const bayOuterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW, L.bayH, L.bayD, 0.005 * S, 1, 2.5));

    const rowDefs = L.isDouble
        ? [
            { tag: 'lo', y: L.hoopH * 0.27, count: L.bayCountPerRow, phaseShift: 0.0 },
            { tag: 'hi', y: L.hoopH * 0.69, count: L.bayCountPerRow, phaseShift: 0.5 }
        ]
        : [{ tag: 'mid', y: L.hoopH * 0.47, count: L.bayCountPerRow, phaseShift: 0.0 }];

    const startRad = (L.gripArcHalfDeg + 14) * (Math.PI / 180);
    const arcSpanRad = Math.PI * 2 - startRad * 2;
    const jingleGroup = markNamedPart(makeGroup('jingle_assemblies_group'));
    animGroup.add(jingleGroup);

    for (const row of rowDefs) {
        for (let i = 0; i < row.count; i++) {
            const frac = (i + 0.5 + row.phaseShift * 0.35) / (row.count + 0.2);
            const ang = startRad + frac * arcSpanRad;
            const bx = Math.sin(ang) * L.rMid;
            const bz = Math.cos(ang) * L.rMid;

            const bayHost = makeGroup(`jingle_bay_${row.tag}_${i}`);
            bayHost.position.set(bx, row.y, bz);
            bayHost.rotation.y = ang;
            jingleGroup.add(bayHost);

            const bayFrame = makeMesh(`jingle_frame_${row.tag}_${i}`, bayOuterGeo, matGrip);
            bayHost.add(bayFrame);

            const pinZ = L.wallThick * 0.28;
            const pin = makeMesh(`jingle_pin_${row.tag}_${i}`, pinGeo, matSteel);
            pin.position.set(0, 0, pinZ);
            bayHost.add(pin);

            const tiltA = (rand() - 0.5) * 0.14;
            const tiltB = (rand() - 0.5) * 0.14;
            const zillLo = makeMesh(`jingle_zill_${row.tag}_${i}_a`, zillGeo, matBrass);
            zillLo.position.set(0, -0.0055 * S, pinZ);
            zillLo.rotation.set(Math.PI + tiltA, 0, tiltB * 0.6);

            const zillHi = makeMesh(`jingle_zill_${row.tag}_${i}_b`, zillGeo, matBrass);
            zillHi.position.set(0, 0.0055 * S, pinZ);
            zillHi.rotation.set(tiltB, 0, -tiltA * 0.6);

            bayHost.add(zillLo, zillHi);
        }
    }
    zillGeo.dispose();
    pinGeo.dispose();
    bayOuterGeo.dispose();

    const gripGroup = markNamedPart(makeGroup('tambourine_grip_zone'));
    animGroup.add(gripGroup);
    const gripSpanW = 2 * L.rOuter * Math.sin((L.gripArcHalfDeg - 4) * Math.PI / 180);
    const gripPad = makeMesh('grip_rubber_sleeve', makeRoundedBox(gripSpanW, L.hoopH * 0.72, L.wallThick + 0.016 * S, 0.010 * S, 2, 2.3), matGrip);
    gripPad.position.set(0, L.hoopH * 0.47, L.rMid + 0.002 * S);
    gripGroup.add(gripPad);

    const thumbRingGeo = new THREE.TorusGeometry(0.019 * S, 0.0055 * S, 8, 16);
    const thumbRing = markNamedPart(makeMesh('grip_thumb_grommet', thumbRingGeo, matBrass));
    thumbRing.position.set(0, L.hoopH * 0.47, L.rOuter + 0.011 * S);
    gripGroup.add(thumbRing);
    thumbRingGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const collar = makeMesh(`grip_collar_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.016 * S, L.hoopH * 0.78, L.wallThick + 0.020 * S, 0.004 * S, 1, 2.5), matBrass);
        collar.position.set(sx * (gripSpanW * 0.49), L.hoopH * 0.47, L.rMid + 0.001 * S);
        collar.rotation.y = sx * 0.32;
        gripGroup.add(collar);

        const led = makeMesh(`stage_led_${sx > 0 ? 'l' : 'r'}`, ledGeo, matGlow, false);
        led.position.set(sx * (gripSpanW * 0.30), L.hoopH * 0.47, L.rOuter + 0.011 * S);
        gripGroup.add(led);
    }
    ledGeo.dispose();

    const backPlaque = markNamedPart(makeMesh('rear_maker_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.040 * S, 0.010 * S, 0.003 * S, 1, 2.5)), matBrass));
    backPlaque.position.set(0, L.hoopH * 0.47, -(L.rOuter + 0.004 * S));
    animGroup.add(backPlaque);
    mountSurfaceDecal('rear_maker_plaque_decal', backPlaque, plaqueDecalMat, [0.084 * S, 0.032 * S], {
        face: '-z', surfaceOffset: 0.0045, parent: animGroup
    });

    const braceGeo = makeRoundedBox(0.028 * S, 0.014 * S, L.rInner * 1.94, 0.004 * S, 1, 2.5);
    const innerBrace = makeMesh('inner_tension_brace', braceGeo, matWood);
    innerBrace.position.set(0, L.hoopH - 0.014 * S, 0);
    innerBrace.rotation.y = 0.42;
    animGroup.add(innerBrace);
    braceGeo.dispose();

    if (L.hasRibbons) {
        const ribbonGroup = markNamedPart(makeGroup('stage_ribbons_group'));
        animGroup.add(ribbonGroup);
        const claspAng = 2.18;
        const cx = Math.sin(claspAng) * (L.rOuter + 0.008 * S);
        const cz = Math.cos(claspAng) * (L.rOuter + 0.008 * S);
        const cy = L.hoopH * 0.56;

        const claspRingGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 8, 14);
        const claspRing = makeMesh('ribbon_clasp_ring', claspRingGeo, matBrass);
        claspRing.position.set(cx, cy, cz);
        claspRing.rotation.y = claspAng + Math.PI * 0.5;
        ribbonGroup.add(claspRing);
        claspRingGeo.dispose();

        const dirX = Math.sin(claspAng);
        const dirZ = Math.cos(claspAng);
        const tanX = Math.cos(claspAng);
        const tanZ = -Math.sin(claspAng);

        const ribbonSpecs = [
            { name: 'stage_ribbon_primary', mat: matRibbonA, spread: -0.022 * S, reach: 0.24 * S, wave: 0.032 * S, width: 0.016 * S },
            { name: 'stage_ribbon_secondary', mat: matRibbonB, spread: 0.004 * S, reach: 0.28 * S, wave: -0.026 * S, width: 0.015 * S },
            { name: 'stage_ribbon_accent', mat: matRibbonC, spread: 0.026 * S, reach: 0.21 * S, wave: 0.024 * S, width: 0.013 * S }
        ];

        for (const spec of ribbonSpecs) {
            const pts = [
                [cx, cy, cz],
                [cx + dirX * 0.045 * S + tanX * spec.spread * 0.5, cy * 0.72, cz + dirZ * 0.045 * S + tanZ * spec.spread * 0.5],
                [cx + dirX * (spec.reach * 0.48) + tanX * (spec.spread + spec.wave), 0.020 * S, cz + dirZ * (spec.reach * 0.48) + tanZ * (spec.spread + spec.wave)],
                [cx + dirX * (spec.reach * 0.78) + tanX * (spec.spread - spec.wave * 0.6), 0.010 * S, cz + dirZ * (spec.reach * 0.78) + tanZ * (spec.spread - spec.wave * 0.6)],
                [cx + dirX * spec.reach + tanX * (spec.spread + spec.wave * 0.4), 0.008 * S, cz + dirZ * spec.reach + tanZ * (spec.spread + spec.wave * 0.4)]
            ];
            const ribGeo = makeTaperedTube(pts, [spec.width * 0.75, spec.width, spec.width, spec.width * 0.92, spec.width * 0.55], 18, 6, {
                profile: 'ribbon', aspect: 0.16, normalHint: [0, 1, 0]
            });
            const ribMesh = makeMesh(spec.name, ribGeo, spec.mat);
            ribbonGroup.add(ribMesh);
            ribGeo.dispose();
        }
    }

    addSocket('grip', animGroup, [0, L.hoopH * 0.47, L.rOuter + 0.012 * S], [0, 0, 0], { provides: 'prop_small' });
    addSocket('top_stack', animGroup, [0, L.headTopY + 0.005 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_tambourine_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
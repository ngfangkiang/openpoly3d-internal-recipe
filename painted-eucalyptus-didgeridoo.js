// Asset: painted_eucalyptus_didgeridoo | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted eucalyptus didgeridoo with ochre dot-art bands, beeswax mouthpiece, optional hardwood display stand & braided strap.
export const meta = {
    id: 'painted_eucalyptus_didgeridoo',
    name: 'Painted Eucalyptus Didgeridoo',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_prop', 'cultural_artifact', 'floor_display'],
    sceneTags: ['didgeridoo', 'instrument', 'music', 'stage', 'eucalyptus', 'painted', 'wood', 'artisan', 'outback'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ochre_earth', options: ['ochre_earth', 'red_desert', 'coastal_indigo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tubeLength: { type: 'number', group: 'proportion', default: 1.45, min: 1.20, max: 1.70, step: 0.05 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasWovenStrap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ochre Stage Didgeridoo',
            values: { colorway: 'ochre_earth', accentColor: '', tubeLength: 1.45, hasDisplayStand: true, hasWovenStrap: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Studio Reed',
            values: { colorway: 'coastal_indigo', accentColor: '', tubeLength: 1.20, hasDisplayStand: true, hasWovenStrap: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Ceremonial Red Desert',
            values: { colorway: 'red_desert', accentColor: '', tubeLength: 1.70, hasDisplayStand: true, hasWovenStrap: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Stage Uplight Performance',
            values: { colorway: 'ochre_earth', accentColor: '#FF9E2C', tubeLength: 1.55, hasDisplayStand: true, hasWovenStrap: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Standalone Field Instrument',
            values: { colorway: 'red_desert', accentColor: '#E07A38', tubeLength: 1.40, hasDisplayStand: false, hasWovenStrap: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['acoustic_djembe_drum', 'stage_bamboo_rainstick', 'artisan_ukulele_stand', 'wooden_marimba_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ochre_earth', 'red_desert', 'coastal_indigo'], 'ochre_earth');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tubeLength = clamp(options.tubeLength, 1.20, 1.70, 1.45);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasWovenStrap = options.hasWovenStrap !== undefined ? Boolean(options.hasWovenStrap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tubeLength, hasDisplayStand, hasWovenStrap, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ochre_earth: {
            bark: '#6E4726', wood: '#9C6B3F', ochre: '#D4842A', cream: '#F5EBDC',
            fiber: '#B8432E', brass: '#D4A24C', wax: '#3B2616', felt: '#2E333B', glow: '#FF9E2C'
        },
        red_desert: {
            bark: '#5B3422', wood: '#8B5634', ochre: '#C9442E', cream: '#F6E8D2',
            fiber: '#D6892C', brass: '#D8A64E', wax: '#331E12', felt: '#2B2D34', glow: '#FF7A2F'
        },
        coastal_indigo: {
            bark: '#4D3B2E', wood: '#856A50', ochre: '#2E6F8E', cream: '#EEF3F6',
            fiber: '#C97B3A', brass: '#C7B484', wax: '#2D241C', felt: '#27303A', glow: '#38D6FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ochre_earth;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyLen: tubeLength * S,
        rBell: 0.068 * S,
        rMid: 0.042 * S,
        rMouth: 0.026 * S,
        waxH: 0.036 * S,
        plinthW: 0.42 * S,
        plinthH: 0.048 * S,
        plinthD: 0.38 * S,
        footH: 0.014 * S,
        standPostH: Math.min(0.68, tubeLength * 0.44) * S,
        standTiltRad: hasDisplayStand ? -0.175 : 0.0,
        didgeBaseY: hasDisplayStand ? 0.064 * S : 0.0,
        didgeBaseZ: hasDisplayStand ? 0.052 * S : 0.0,
        hasDisplayStand,
        hasWovenStrap,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matBark = makeMat('mat_eucalyptus_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.78, metalness: 0.02, microKind: 'bark', weathering: 'subtle'
    });
    const matWood = makeMat('mat_eucalyptus_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.02, microKind: 'wood'
    });
    const matOchre = makeMat('mat_ochre_paint', 'primary_surface', {
        color: pal.ochre, roughness: 0.86, metalness: 0.01, microKind: 'stone'
    });
    const matCream = makeMat('mat_cream_paint', 'secondary_trim', {
        color: pal.cream, roughness: 0.84, metalness: 0.01, microKind: 'stone'
    });
    const matWax = makeMat('mat_beeswax_rim', 'organic_skin', {
        color: pal.wax, roughness: 0.42, metalness: 0.04, microKind: 'leather'
    });
    const matFiber = makeMat('mat_woven_fiber', 'cloth_accent', {
        color: pal.fiber, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFelt = makeMat('mat_felt_pad', 'cloth_accent', {
        color: pal.felt, roughness: 0.90, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_stage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matDotDecal = makeCanvasDecal('mat_dot_art_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = pal.cream;
        ctx.lineWidth = 6;
        for (const yOff of [0.14, 0.86]) {
            ctx.beginPath();
            ctx.moveTo(w * 0.10, h * yOff);
            ctx.lineTo(w * 0.90, h * yOff);
            ctx.stroke();
        }
        for (let i = 0; i < 14; i++) {
            const x = w * (0.12 + (i / 13) * 0.76);
            ctx.fillStyle = i % 2 === 0 ? pal.ochre : pal.cream;
            ctx.beginPath();
            ctx.arc(x, h * 0.21, 7, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(x, h * 0.79, 7, 0, Math.PI * 2);
            ctx.fill();
        }
        const rings = [
            { r: w * 0.24, count: 22, dotR: 7, color: pal.cream },
            { r: w * 0.17, count: 16, dotR: 8, color: pal.ochre },
            { r: w * 0.10, count: 10, dotR: 6, color: pal.cream }
        ];
        for (const ring of rings) {
            ctx.fillStyle = ring.color;
            for (let i = 0; i < ring.count; i++) {
                const a = (i / ring.count) * Math.PI * 2;
                ctx.beginPath();
                ctx.arc(cx + Math.cos(a) * ring.r, cy + Math.sin(a) * ring.r, ring.dotR, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        ctx.fillStyle = pal.ochre;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.048, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.cream;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.14, cy - 26);
        ctx.quadraticCurveTo(w * 0.22, cy, w * 0.14, cy + 26);
        ctx.moveTo(w * 0.86, cy - 26);
        ctx.quadraticCurveTo(w * 0.78, cy, w * 0.86, cy + 26);
        ctx.stroke();
    }, { size: 512, roughness: 0.84, metalness: 0.01, transparent: true });

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B2219';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.cream;
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('YIDAKI · EUCALYPTUS', w * 0.5, h * 0.42, w * 0.84);
        ctx.fillStyle = pal.ochre;
        ctx.font = '600 28px sans-serif';
        ctx.fillText('HAND-PAINTED STAGE REED', w * 0.5, h * 0.72, w * 0.82);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ochre_earth;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_eucalyptus_bark) matByName.mat_eucalyptus_bark.color.set(p.bark);
        if (matByName.mat_eucalyptus_wood) matByName.mat_eucalyptus_wood.color.set(p.wood);
        if (matByName.mat_ochre_paint) matByName.mat_ochre_paint.color.set(p.ochre);
        if (matByName.mat_cream_paint) matByName.mat_cream_paint.color.set(p.cream);
        if (matByName.mat_woven_fiber) matByName.mat_woven_fiber.color.set(p.fiber);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_beeswax_rim) matByName.mat_beeswax_rim.color.set(p.wax);
        if (matByName.mat_stage_glow) {
            matByName.mat_stage_glow.color.set(g);
            setDayEmissive(matByName.mat_stage_glow, g, 0.18);
            setNightEmissive(matByName.mat_stage_glow, g, 1.50);
        }
    });

    const evalSpine = (u) => {
        const y = u * L.bodyLen;
        const bendX = Math.sin(u * Math.PI * 1.15) * 0.016 * S * (1.0 - 0.35 * u);
        const bendZ = Math.sin(u * Math.PI) * 0.012 * S;
        const bellFlare = Math.pow(1.0 - u, 2.6) * (L.rBell - L.rMid);
        const taper = L.rMid + (L.rMouth - L.rMid) * Math.pow(u, 0.85);
        const r = taper + bellFlare;
        return { pos: [bendX, y, bendZ], r };
    };

    const sampleSubTube = (u0, u1, rAdd, steps) => {
        const pts = [];
        const rads = [];
        for (let i = 0; i <= steps; i++) {
            const u = u0 + (u1 - u0) * (i / steps);
            const sp = evalSpine(u);
            pts.push(sp.pos);
            rads.push(sp.r + rAdd);
        }
        return { pts, rads };
    };

    const didgeGroup = makeGroup('didgeridoo_body_group');
    didgeGroup.position.set(0, L.didgeBaseY, L.didgeBaseZ);
    didgeGroup.rotation.set(L.standTiltRad, 0, 0);
    animGroup.add(didgeGroup);

    const mainSample = sampleSubTube(0.0, 1.0, 0.0, 12);
    const bodyGeo = makeTaperedTube(mainSample.pts, mainSample.rads, lodSeg(28, 14), lodSeg(18, 10), { capEnds: true });
    const bodyMesh = markNamedPart(makeMesh('didgeridoo_eucalyptus_shaft', bodyGeo, matBark));
    didgeGroup.add(bodyMesh);

    const bellRimGeo = makeLatheProfile([
        [0, 0.032 * S],
        [L.rBell * 0.62, 0.032 * S],
        [L.rBell * 0.66, 0.004 * S],
        [L.rBell * 0.96, 0.0],
        [L.rBell * 1.08, 0.010 * S],
        [L.rBell * 1.04, 0.044 * S],
        [L.rBell * 0.94, 0.056 * S],
        [0, 0.056 * S]
    ], lodSeg(18, 10));
    const bellRim = markNamedPart(makeMesh('didgeridoo_bell_rim', bellRimGeo, matWood));
    didgeGroup.add(bellRim);

    const bellBoreGeo = makeLatheProfile([
        [0, 0.006 * S],
        [L.rBell * 0.60, 0.006 * S],
        [L.rBell * 0.56, 0.038 * S],
        [0, 0.038 * S]
    ], lodSeg(14, 8));
    const bellBore = makeMesh('didgeridoo_bell_cavity', bellBoreGeo, matFelt);
    didgeGroup.add(bellBore);

    const tipSp = evalSpine(1.0);
    const waxGeo = makeLatheProfile([
        [0, 0],
        [L.rMouth * 1.08, 0],
        [L.rMouth * 1.24, L.waxH * 0.32],
        [L.rMouth * 1.28, L.waxH * 0.72],
        [L.rMouth * 1.12, L.waxH],
        [L.rMouth * 0.62, L.waxH],
        [L.rMouth * 0.54, L.waxH * 0.45],
        [0, L.waxH * 0.45]
    ], lodSeg(16, 10));
    const waxMesh = markNamedPart(makeMesh('didgeridoo_beeswax_mouthpiece', waxGeo, matWax));
    waxMesh.position.set(tipSp.pos[0], tipSp.pos[1] - 0.008 * S, tipSp.pos[2]);
    didgeGroup.add(waxMesh);

    const mouthBoreGeo = makeLatheProfile([
        [0, L.waxH * 0.44],
        [L.rMouth * 0.52, L.waxH * 0.44],
        [L.rMouth * 0.56, L.waxH * 0.94],
        [0, L.waxH * 0.94]
    ], lodSeg(12, 8));
    const mouthBore = makeMesh('didgeridoo_mouthpiece_bore', mouthBoreGeo, matFelt);
    mouthBore.position.copy(waxMesh.position);
    didgeGroup.add(mouthBore);

    const ferruleSample = sampleSubTube(0.955, 0.985, 0.004 * S, 3);
    const ferruleMesh = makeMesh('didgeridoo_neck_ferrule', makeTaperedTube(ferruleSample.pts, ferruleSample.rads, 6, lodSeg(16, 10), { capEnds: true }), matBrass);
    didgeGroup.add(ferruleMesh);

    const paintedBands = [
        { name: 'paint_band_bell_ochre', u0: 0.055, u1: 0.145, rAdd: 0.0045 * S, mat: matOchre },
        { name: 'paint_band_bell_cream', u0: 0.165, u1: 0.215, rAdd: 0.0042 * S, mat: matCream },
        { name: 'paint_band_mid_ochre', u0: 0.440, u1: 0.555, rAdd: 0.0045 * S, mat: matOchre },
        { name: 'paint_band_mid_cream', u0: 0.575, u1: 0.620, rAdd: 0.0042 * S, mat: matCream },
        { name: 'paint_band_upper_ochre', u0: 0.835, u1: 0.915, rAdd: 0.0042 * S, mat: matOchre }
    ];
    for (const band of paintedBands) {
        const sub = sampleSubTube(band.u0, band.u1, band.rAdd, 5);
        const bMesh = markNamedPart(makeMesh(band.name, makeTaperedTube(sub.pts, sub.rads, lodSeg(10, 6), lodSeg(16, 10), { capEnds: true }), band.mat));
        didgeGroup.add(bMesh);
    }

    const dotGeo = makeSmoothBlob(0.0068 * S, { wSeg: 7, hSeg: 5, amp: 0.06, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0, seed: 11 });
    const dotRings = [
        { u: 0.10, count: 8, mat: matCream, tag: 'bell' },
        { u: 0.50, count: 6, mat: matCream, tag: 'mid' },
        { u: 0.875, count: 6, mat: matCream, tag: 'top' }
    ];
    for (const ring of dotRings) {
        const sp = evalSpine(ring.u);
        for (let i = 0; i < ring.count; i++) {
            const ang = (i / ring.count) * Math.PI * 2 + (ring.tag === 'mid' ? 0.35 : 0);
            const rPos = sp.r + 0.0038 * S;
            const dot = makeMesh(`dot_stud_${ring.tag}_${i}`, dotGeo, i % 2 === 0 ? ring.mat : matBrass);
            dot.position.set(sp.pos[0] + Math.cos(ang) * rPos, sp.pos[1], sp.pos[2] + Math.sin(ang) * rPos);
            dot.rotation.set(0, -ang, Math.PI * 0.5);
            didgeGroup.add(dot);
        }
    }
    dotGeo.dispose();

    const knotSpecs = [
        { name: 'bark_knot_front_low', u: 0.34, ang: 0.65, rK: 0.011 * S },
        { name: 'bark_knot_back_mid', u: 0.68, ang: -2.25, rK: 0.010 * S },
        { name: 'bark_knot_side_high', u: 0.76, ang: 2.35, rK: 0.0085 * S }
    ];
    for (let i = 0; i < knotSpecs.length; i++) {
        const k = knotSpecs[i];
        const sp = evalSpine(k.u);
        const knot = makeMesh(k.name, makeSmoothBlob(k.rK, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.72, seed: 30 + i * 7 }), matWood);
        knot.position.set(sp.pos[0] + Math.cos(k.ang) * (sp.r - 0.003 * S), sp.pos[1], sp.pos[2] + Math.sin(k.ang) * (sp.r - 0.003 * S));
        didgeGroup.add(knot);
    }

    const frontDecalHost = makeMesh('bell_art_canvas_front', makeTaperedTube(
        sampleSubTube(0.235, 0.415, 0.002 * S, 6).pts,
        sampleSubTube(0.235, 0.415, 0.002 * S, 6).rads,
        lodSeg(12, 6), lodSeg(16, 10), { capEnds: true }
    ), matBark);
    didgeGroup.add(frontDecalHost);

    mountSurfaceDecal('didgeridoo_dot_art_front', frontDecalHost, matDotDecal, [0.082 * S, 0.195 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: didgeGroup
    });
    mountSurfaceDecal('didgeridoo_dot_art_back', frontDecalHost, matDotDecal, [0.078 * S, 0.185 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: didgeGroup
    });

    if (L.hasWovenStrap) {
        const lowCollar = sampleSubTube(0.220, 0.250, 0.007 * S, 3);
        const upCollar = sampleSubTube(0.775, 0.805, 0.007 * S, 3);
        const lowBind = markNamedPart(makeMesh('strap_binding_low', makeTaperedTube(lowCollar.pts, lowCollar.rads, 6, lodSeg(14, 8), { capEnds: true }), matFiber));
        const upBind = markNamedPart(makeMesh('strap_binding_high', makeTaperedTube(upCollar.pts, upCollar.rads, 6, lodSeg(14, 8), { capEnds: true }), matFiber));
        didgeGroup.add(lowBind, upBind);

        const spLow = evalSpine(0.235);
        const spUp = evalSpine(0.790);
        const eyeGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.007 * S], [0, 0.007 * S]], 10);
        const eyeLow = makeMesh('strap_eyelet_low', eyeGeo, matBrass);
        eyeLow.position.set(spLow.pos[0] + spLow.r + 0.004 * S, spLow.pos[1], spLow.pos[2] - 0.010 * S);
        eyeLow.rotation.z = -Math.PI * 0.5;
        const eyeUp = makeMesh('strap_eyelet_high', eyeGeo, matBrass);
        eyeUp.position.set(spUp.pos[0] + spUp.r + 0.004 * S, spUp.pos[1], spUp.pos[2] - 0.010 * S);
        eyeUp.rotation.z = -Math.PI * 0.5;
        didgeGroup.add(eyeLow, eyeUp);
        eyeGeo.dispose();

        const slingPts = [
            [spUp.pos[0] + spUp.r + 0.004 * S, spUp.pos[1], spUp.pos[2] - 0.008 * S],
            [spUp.pos[0] + spUp.r + 0.068 * S, (spUp.pos[1] * 0.72 + spLow.pos[1] * 0.28), spUp.pos[2] - 0.046 * S],
            [spLow.pos[0] + spLow.r + 0.088 * S, (spUp.pos[1] * 0.42 + spLow.pos[1] * 0.58), spLow.pos[2] - 0.058 * S],
            [spLow.pos[0] + spLow.r + 0.056 * S, (spUp.pos[1] * 0.16 + spLow.pos[1] * 0.84), spLow.pos[2] - 0.036 * S],
            [spLow.pos[0] + spLow.r + 0.004 * S, spLow.pos[1], spLow.pos[2] - 0.008 * S]
        ];
        const slingMesh = markNamedPart(makeMesh('woven_carry_strap', makeTaperedTube(slingPts, 0.010 * S, lodSeg(18, 10), 8, {
            profile: 'strap', aspect: 2.1, normalHint: [0, 0, 1], capEnds: true
        }), matFiber));
        didgeGroup.add(slingMesh);

        const podGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 0.78, scaleY: 1.35, scaleZ: 0.78, seed: 52 });
        const tasselAnchors = [
            { tag: 'a', xOff: 0.014 * S, zOff: -0.014 * S, drop: 0.095 * S },
            { tag: 'b', xOff: -0.010 * S, zOff: -0.022 * S, drop: 0.125 * S }
        ];
        for (const t of tasselAnchors) {
            const pTop = [spUp.pos[0] + spUp.r + 0.004 * S, spUp.pos[1] - 0.004 * S, spUp.pos[2] - 0.008 * S];
            const pBot = [pTop[0] + t.xOff, pTop[1] - t.drop, pTop[2] + t.zOff];
            makeStrutBetween(`tassel_cord_${t.tag}`, pTop, pBot, 0.0032 * S, matFiber, { parent: didgeGroup, embed: 0.006 * S });
            const bead = makeMesh(`tassel_seed_pod_${t.tag}`, podGeo, t.tag === 'a' ? matOchre : matCream);
            bead.position.set(pBot[0], pBot[1] - 0.008 * S, pBot[2]);
            didgeGroup.add(bead);
        }
        podGeo.dispose();
    }

    let standGroup = null;
    if (L.hasDisplayStand) {
        standGroup = makeGroup('display_stand_group');
        animGroup.add(standGroup);

        const plinthMesh = markNamedPart(makeMesh(
            'stand_plinth_base',
            bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 2, L.smoothness)),
            matWood
        ));
        plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
        standGroup.add(plinthMesh);

        const footGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.028 * S, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]], 10);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFelt);
                foot.position.set(sx * (L.plinthW * 0.39), 0, sz * (L.plinthD * 0.38));
                standGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plinthTopY = L.footH + L.plinthH;
        const cupGeo = makeLatheProfile([
            [0, 0],
            [L.rBell * 1.38, 0],
            [L.rBell * 1.44, 0.018 * S],
            [L.rBell * 1.24, 0.030 * S],
            [L.rBell * 1.05, 0.030 * S],
            [L.rBell * 1.02, 0.012 * S],
            [0, 0.012 * S]
        ], lodSeg(18, 10));
        const baseCup = markNamedPart(makeMesh('stand_bell_cradle_cup', cupGeo, matBark));
        baseCup.position.set(0, plinthTopY - 0.004 * S, L.didgeBaseZ);
        standGroup.add(baseCup);

        const glowRingGeo = makeLatheProfile([
            [L.rBell * 1.44, 0],
            [L.rBell * 1.62, 0],
            [L.rBell * 1.62, 0.008 * S],
            [L.rBell * 1.44, 0.008 * S],
            [L.rBell * 1.44, 0]
        ], lodSeg(20, 12));
        const glowRing = markNamedPart(makeMesh('stand_stage_uplight_ring', glowRingGeo, matGlow, false));
        glowRing.position.set(0, plinthTopY - 0.001 * S, L.didgeBaseZ);
        standGroup.add(glowRing);

        const bezelGeo = makeLatheProfile([
            [L.rBell * 1.62, 0],
            [L.rBell * 1.72, 0],
            [L.rBell * 1.70, 0.010 * S],
            [L.rBell * 1.61, 0.010 * S],
            [L.rBell * 1.62, 0]
        ], lodSeg(20, 12));
        const bezelRing = makeMesh('stand_uplight_brass_bezel', bezelGeo, matBrass);
        bezelRing.position.set(0, plinthTopY - 0.001 * S, L.didgeBaseZ);
        standGroup.add(bezelRing);

        const yokeY = plinthTopY + L.standPostH;
        const contactLocalY = (yokeY - L.didgeBaseY) / Math.cos(L.standTiltRad);
        const contactU = clamp(contactLocalY / L.bodyLen, 0.25, 0.65, 0.42);
        const contactSp = evalSpine(contactU);
        const yokeZ = L.didgeBaseZ + contactSp.pos[1] * Math.sin(L.standTiltRad) + contactSp.pos[2] * Math.cos(L.standTiltRad);
        const yokeX = contactSp.pos[0];

        const postBotZ = -L.plinthD * 0.34;
        const postHalfX = L.plinthW * 0.32;
        const yokeHalfX = contactSp.r + 0.020 * S;
        const boltGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.010 * S, 0.012 * S], [0, 0.012 * S]], 8);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `stand_aframe_post_${tag}`,
                [sgn * postHalfX, plinthTopY - 0.010 * S, postBotZ],
                [yokeX + sgn * yokeHalfX, yokeY, yokeZ - 0.022 * S],
                [0.018 * S, 0.014 * S],
                matWood,
                { parent: standGroup, embed: 0.012 * S }
            );
            const bolt = makeMesh(`stand_post_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(yokeX + sgn * (yokeHalfX + 0.008 * S), yokeY, yokeZ - 0.022 * S);
            bolt.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            standGroup.add(bolt);
        }
        boltGeo.dispose();

        const braceY = plinthTopY + L.standPostH * 0.42;
        const braceX = postHalfX * 0.58 + yokeHalfX * 0.42;
        const braceZ = postBotZ * 0.58 + (yokeZ - 0.022 * S) * 0.42;
        makeStrutBetween(
            'stand_rear_cross_brace',
            [-braceX, braceY, braceZ],
            [braceX, braceY, braceZ],
            0.012 * S,
            matBark,
            { parent: standGroup, embed: 0.016 * S }
        );

        const rCradle = contactSp.r + 0.014 * S;
        const yokePts = [];
        for (let i = 0; i <= 8; i++) {
            const a = -Math.PI * 0.12 + (i / 8) * Math.PI * 1.24;
            yokePts.push([yokeX + Math.cos(a) * rCradle, yokeY, yokeZ - Math.sin(a) * rCradle]);
        }
        const yokeMesh = markNamedPart(makeMesh('stand_upper_yoke', makeTaperedTube(yokePts, 0.013 * S, 14, 10, { capEnds: true }), matWood));
        standGroup.add(yokeMesh);

        const padPts = [];
        for (let i = 0; i <= 6; i++) {
            const a = Math.PI * 0.12 + (i / 6) * Math.PI * 0.76;
            padPts.push([yokeX + Math.cos(a) * (contactSp.r + 0.004 * S), yokeY, yokeZ - Math.sin(a) * (contactSp.r + 0.004 * S)]);
        }
        const padMesh = makeMesh('stand_yoke_felt_cushion', makeTaperedTube(padPts, 0.009 * S, 10, 8, { capEnds: true }), matFelt);
        standGroup.add(padMesh);

        const plaqueFrame = markNamedPart(makeMesh(
            'stand_brass_plaque_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.038 * S, 0.014 * S, 0.004 * S, 1, 2.5)),
            matBrass
        ));
        mountOnBounds(plaqueFrame, plinthMesh, '+z', 0.003 * S, [0, 0, 0], standGroup);
        mountSurfaceDecal('stand_plaque_label', plaqueFrame, matPlaqueDecal, [0.132 * S, 0.030 * S], {
            face: '+z', surfaceOffset: 0.0045, parent: standGroup
        });
    }

    const midSp = evalSpine(0.55);
    addSocket('grip', didgeGroup, [midSp.pos[0], midSp.pos[1], midSp.pos[2]], [0, 0, 0], { provides: 'prop_small' });
    addSocket('mouthpiece_fx', didgeGroup, [tipSp.pos[0], tipSp.pos[1] + L.waxH, tipSp.pos[2]], [0, 0, 0], { accepts: ['vfx_breath', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, 0, L.hasDisplayStand ? L.plinthD * 0.5 + 0.08 * S : L.rBell + 0.10 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(didgeGroup, { name: 'col_didgeridoo_body', type: 'capsule', parentNode: animGroup, layer: 'prop' });
    if (standGroup) {
        addAutoCollider(standGroup, { name: 'col_display_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}
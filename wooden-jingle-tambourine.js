// Asset: wooden_jingle_tambourine | Pack: music_stage | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'wooden_jingle_tambourine',
    name: 'Wooden Jingle Tambourine',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'percussion_prop', 'handheld_pickup', 'stage_decor'],
    sceneTags: ['tambourine', 'instrument', 'percussion', 'music', 'stage', 'wood', 'brass', 'jingle', 'folk', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_maple', options: ['warm_maple', 'walnut_folk', 'festival_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shellDiameter: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.40, step: 0.04 },
        jingleRows: { type: 'select', group: 'structure', default: 'double', options: ['single', 'double'] },
        hasRibbons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artisan Maple Double-Row', values: { colorway: 'warm_maple', accentColor: '', shellDiameter: 0.32, jingleRows: 'double', hasRibbons: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Folk Single-Row', values: { colorway: 'walnut_folk', accentColor: '', shellDiameter: 0.24, jingleRows: 'single', hasRibbons: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Festival Tambourine', values: { colorway: 'festival_crimson', accentColor: '', shellDiameter: 0.40, jingleRows: 'double', hasRibbons: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Stage Night Encore', values: { colorway: 'festival_crimson', accentColor: '#FF9E2C', shellDiameter: 0.36, jingleRows: 'double', hasRibbons: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Slim Walnut Ribboned', values: { colorway: 'walnut_folk', accentColor: '#00E5FF', shellDiameter: 0.32, jingleRows: 'single', hasRibbons: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stage_acoustic_guitar_stand', 'wooden_cajon_drum', 'brass_stage_trumpet_rack', 'vintage_stage_microphone_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_maple', 'walnut_folk', 'festival_crimson'], 'warm_maple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shellDiameter = clamp(options.shellDiameter, 0.24, 0.40, 0.32);
    const jingleRows = pick(options.jingleRows, ['single', 'double'], 'double');
    const hasRibbons = options.hasRibbons !== undefined ? Boolean(options.hasRibbons) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, shellDiameter, jingleRows, hasRibbons, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_maple: {
            wood: '#B47B46',
            woodDark: '#7C4F28',
            head: '#F5E8CC',
            grip: '#6B3E24',
            brass: '#D8A64A',
            steel: '#B8C4D0',
            ribbonA: '#C93B4B',
            ribbonB: '#2F6FD6',
            motifPrimary: '#8B4A24',
            motifAccent: '#C93B4B',
            glow: '#FF9E2C'
        },
        walnut_folk: {
            wood: '#6E4726',
            woodDark: '#472B16',
            head: '#EFE0BE',
            grip: '#3E2618',
            brass: '#CFA044',
            steel: '#AAB6C4',
            ribbonA: '#3B8C5A',
            ribbonB: '#D4A24C',
            motifPrimary: '#4A2E19',
            motifAccent: '#3B8C5A',
            glow: '#FFD166'
        },
        festival_crimson: {
            wood: '#9A2E3A',
            woodDark: '#641C26',
            head: '#FFF4DC',
            grip: '#4A2B1D',
            brass: '#E2B452',
            steel: '#C4D0DC',
            ribbonA: '#E8A838',
            ribbonB: '#2E7D8B',
            motifPrimary: '#7B1E2A',
            motifAccent: '#D49A2A',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_maple;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isDouble = jingleRows === 'double';
    const rOuterVal = (shellDiameter * 0.5) * S;
    const wallThickVal = clamp(shellDiameter * 0.085, 0.022, 0.032, 0.026) * S;
    const shellHVal = (isDouble ? 0.086 : 0.060) * S;
    const rimBandHVal = 0.014 * S;
    const midBandHVal = 0.011 * S;
    const rZilVal = clamp(shellDiameter * 0.082, 0.020, 0.030, 0.025) * S;

    const L = strictLayout({
        S,
        rOuter: rOuterVal,
        rInner: rOuterVal - wallThickVal,
        rMid: rOuterVal - wallThickVal * 0.5,
        wallThick: wallThickVal,
        shellH: shellHVal,
        rimBandH: rimBandHVal,
        midBandH: midBandHVal,
        headY: shellHVal - 0.008 * S,
        rZil: rZilVal,
        rPin: 0.0028 * S,
        rTack: 0.0062 * S,
        staveW: 0.020 * S,
        staveD: wallThickVal - 0.006 * S,
        slotCount: 7,
        gripAngle: 0.0,
        gripSpanRad: 0.96,
        bevel: 0.0035 * S
    });

    const matWood = makeMat('mat_tambourine_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.03,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matWoodDark = makeMat('mat_tambourine_wood_dark', 'wood_natural', {
        color: pal.woodDark,
        roughness: 0.76,
        metalness: 0.02
    });
    const matHead = makeMat('mat_tambourine_head', 'organic_skin', {
        color: pal.head,
        roughness: 0.85,
        metalness: 0.01,
        microKind: 'leather'
    });
    const matGrip = makeMat('mat_tambourine_grip', 'secondary_trim', {
        color: pal.grip,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'leather'
    });
    const matBrass = makeMat('mat_tambourine_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_tambourine_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.30,
        metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matRibbonA = makeMat('mat_tambourine_ribbon_a', 'cloth_accent', {
        color: pal.ribbonA,
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matRibbonB = makeMat('mat_tambourine_ribbon_b', 'cloth_accent', {
        color: pal.ribbonB,
        roughness: 0.80,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_tambourine_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matHeadMotif = makeCanvasDecal('mat_tambourine_motif', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;

        ctx.clearRect(0, 0, w, h);

        ctx.strokeStyle = pal.motifPrimary;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.94, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.motifAccent;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            const px = cx + Math.cos(a) * rad * 0.90;
            const py = cy + Math.sin(a) * rad * 0.90;
            ctx.fillStyle = i % 2 === 0 ? pal.brass : pal.motifAccent;
            ctx.beginPath();
            ctx.arc(px, py, 4.5, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.save();
        ctx.translate(cx, cy);
        for (let i = 0; i < 12; i++) {
            ctx.rotate((Math.PI * 2) / 12);
            ctx.fillStyle = i % 2 === 0 ? pal.motifPrimary : pal.motifAccent;
            ctx.beginPath();
            ctx.moveTo(0, -rad * 0.24);
            ctx.lineTo(rad * 0.08, -rad * 0.50);
            ctx.lineTo(0, -rad * 0.76);
            ctx.lineTo(-rad * 0.08, -rad * 0.50);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();

        ctx.fillStyle = pal.head;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.26, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.motifPrimary;
        ctx.lineWidth = 5;
        ctx.stroke();

        ctx.fillStyle = pal.motifPrimary;
        ctx.beginPath();
        ctx.ellipse(cx - 18, cy + 16, 13, 9, -0.35, 0, Math.PI * 2);
        ctx.ellipse(cx + 18, cy + 8, 13, 9, -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.motifPrimary;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(cx - 7, cy + 14);
        ctx.lineTo(cx - 7, cy - 30);
        ctx.lineTo(cx + 29, cy - 38);
        ctx.lineTo(cx + 29, cy + 6);
        ctx.stroke();
        ctx.lineWidth = 9;
        ctx.beginPath();
        ctx.moveTo(cx - 8, cy - 28);
        ctx.lineTo(cx + 30, cy - 36);
        ctx.stroke();
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.84,
        metalness: 0.01
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_maple;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tambourine_wood) matByName.mat_tambourine_wood.color.set(p.wood);
        if (matByName.mat_tambourine_wood_dark) matByName.mat_tambourine_wood_dark.color.set(p.woodDark);
        if (matByName.mat_tambourine_head) matByName.mat_tambourine_head.color.set(p.head);
        if (matByName.mat_tambourine_grip) matByName.mat_tambourine_grip.color.set(p.grip);
        if (matByName.mat_tambourine_brass) matByName.mat_tambourine_brass.color.set(p.brass);
        if (matByName.mat_tambourine_steel) matByName.mat_tambourine_steel.color.set(p.steel);
        if (matByName.mat_tambourine_ribbon_a) matByName.mat_tambourine_ribbon_a.color.set(p.ribbonA);
        if (matByName.mat_tambourine_ribbon_b) matByName.mat_tambourine_ribbon_b.color.set(p.ribbonB);
        if (matByName.mat_tambourine_glow) {
            matByName.mat_tambourine_glow.color.set(g);
            setDayEmissive(matByName.mat_tambourine_glow, g, 0.18);
            setNightEmissive(matByName.mat_tambourine_glow, g, 1.45);
        }
    });

    const ringSegs = lodSeg(32, 20);
    const makeHollowRingGeo = (rIn, rOut, y0, y1, bev) => {
        const b = Math.min(bev, (rOut - rIn) * 0.28, (y1 - y0) * 0.28);
        return makeLatheProfile([
            [rIn + b, y0],
            [rOut - b, y0],
            [rOut, y0 + b],
            [rOut, y1 - b],
            [rOut - b, y1],
            [rIn + b, y1],
            [rIn, y1 - b],
            [rIn, y0 + b],
            [rIn + b, y0]
        ], ringSegs);
    };

    const bodyNodes = [];

    const botRingGeo = makeHollowRingGeo(L.rInner, L.rOuter, 0, L.rimBandH, L.bevel);
    const botRing = markNamedPart(makeMesh('tambourine_rim_bottom', botRingGeo, matWood));
    animGroup.add(botRing);
    bodyNodes.push(botRing);
    botRingGeo.dispose();

    const topRingGeo = makeHollowRingGeo(L.rInner, L.rOuter, L.shellH - L.rimBandH, L.shellH, L.bevel);
    const topRing = markNamedPart(makeMesh('tambourine_rim_top', topRingGeo, matWood));
    animGroup.add(topRing);
    bodyNodes.push(topRing);
    topRingGeo.dispose();

    if (isDouble) {
        const midY0 = L.shellH * 0.5 - L.midBandH * 0.5;
        const midY1 = L.shellH * 0.5 + L.midBandH * 0.5;
        const midRingGeo = makeHollowRingGeo(L.rInner + 0.0015 * S, L.rOuter - 0.0015 * S, midY0, midY1, L.bevel * 0.7);
        const midRing = markNamedPart(makeMesh('tambourine_rim_mid', midRingGeo, matWoodDark));
        animGroup.add(midRing);
        bodyNodes.push(midRing);
        midRingGeo.dispose();
    }

    const linerGeo = makeHollowRingGeo(L.rInner - 0.005 * S, L.rInner + 0.002 * S, L.shellH - L.rimBandH - 0.006 * S, L.shellH - 0.005 * S, 0.002 * S);
    const liner = makeMesh('tambourine_inner_liner', linerGeo, matWoodDark);
    animGroup.add(liner);
    linerGeo.dispose();

    const headGeo = makeLatheProfile([
        [0, L.headY - 0.007 * S],
        [L.rInner + 0.005 * S, L.headY - 0.007 * S],
        [L.rInner + 0.005 * S, L.headY - 0.001 * S],
        [L.rInner * 0.94, L.headY + 0.0015 * S],
        [0, L.headY + 0.0025 * S]
    ], ringSegs);
    const drumhead = markNamedPart(makeMesh('tambourine_drumhead', headGeo, matHead));
    animGroup.add(drumhead);
    bodyNodes.push(drumhead);
    headGeo.dispose();

    const motifDiam = L.rInner * 2 * 0.86;
    mountSurfaceDecal('tambourine_head_motif', drumhead, matHeadMotif, [motifDiam, motifDiam], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const arcStart = L.gripAngle + L.gripSpanRad * 0.5;
    const arcTotal = Math.PI * 2 - L.gripSpanRad;
    const slotStep = arcTotal / L.slotCount;
    const staveH = L.shellH - L.rimBandH * 1.1;
    const staveGeo = makeRoundedBox(L.staveW, staveH, L.staveD, 0.004 * S, 1, 2.5);

    for (let i = 0; i <= L.slotCount; i++) {
        const ang = arcStart + i * slotStep;
        const stave = makeMesh(`tambourine_stave_${i}`, staveGeo, matWood);
        stave.position.set(Math.sin(ang) * L.rMid, L.shellH * 0.5, Math.cos(ang) * L.rMid);
        stave.rotation.y = ang;
        animGroup.add(stave);
    }
    staveGeo.dispose();

    const zilSegs = lodSeg(14, 10);
    const zilGeo = makeLatheProfile([
        [0, -0.0012 * S],
        [L.rZil * 0.42, -0.0012 * S],
        [L.rZil * 0.75, -0.0004 * S],
        [L.rZil, 0.0012 * S],
        [L.rZil, 0.0024 * S],
        [L.rZil * 0.72, 0.0010 * S],
        [L.rZil * 0.40, 0.0026 * S],
        [0, 0.0028 * S]
    ], zilSegs);

    const tierYs = isDouble
        ? [L.rimBandH + (L.shellH * 0.5 - L.midBandH * 0.5 - L.rimBandH) * 0.5, L.shellH * 0.5 + L.midBandH * 0.5 + (L.shellH - L.rimBandH - (L.shellH * 0.5 + L.midBandH * 0.5)) * 0.5]
        : [L.shellH * 0.5];

    for (let i = 0; i < L.slotCount; i++) {
        const ang = arcStart + (i + 0.5) * slotStep;
        const px = Math.sin(ang) * L.rMid;
        const pz = Math.cos(ang) * L.rMid;

        makeStrutBetween(
            `jingle_pin_${i}`,
            [px, L.rimBandH * 0.5, pz],
            [px, L.shellH - L.rimBandH * 0.5, pz],
            L.rPin,
            matSteel,
            { parent: animGroup, embed: 0.004 * S, radialSeg: 6 }
        );

        for (let tIdx = 0; tIdx < tierYs.length; tIdx++) {
            const ty = tierYs[tIdx];
            const tiltX = (rand() - 0.5) * 0.10;
            const tiltZ = (rand() - 0.5) * 0.10;

            const zilBot = makeMesh(`jingle_zil_${i}_${tIdx}_a`, zilGeo, matBrass);
            zilBot.position.set(px, ty - 0.0026 * S, pz);
            zilBot.rotation.set(Math.PI + tiltX, ang, tiltZ);

            const zilTop = makeMesh(`jingle_zil_${i}_${tIdx}_b`, zilGeo, matBrass);
            zilTop.position.set(px, ty + 0.0026 * S, pz);
            zilTop.rotation.set(tiltX * 0.8, ang + 0.4, -tiltZ * 0.8);

            animGroup.add(zilBot, zilTop);
        }
    }
    zilGeo.dispose();

    const gripChordW = 2 * L.rMid * Math.sin(L.gripSpanRad * 0.36);
    const gripBolster = markNamedPart(makeMesh(
        'tambourine_grip_bolster',
        makeRoundedBox(gripChordW, L.shellH - 0.006 * S, L.wallThick + 0.008 * S, 0.008 * S, 2, 2.35),
        matWoodDark
    ));
    gripBolster.position.set(0, L.shellH * 0.5, L.rMid + 0.002 * S);
    animGroup.add(gripBolster);
    bodyNodes.push(gripBolster);

    const gripWrap = markNamedPart(makeMesh(
        'tambourine_grip_wrap',
        makeRoundedBox(gripChordW * 0.62, L.shellH - 0.012 * S, L.wallThick + 0.015 * S, 0.009 * S, 2, 2.3),
        matGrip
    ));
    gripWrap.position.set(0, L.shellH * 0.5, L.rMid + 0.003 * S);
    animGroup.add(gripWrap);

    const grommetGeo = makeHollowRingGeo(0.010 * S, 0.017 * S, -0.006 * S, 0.006 * S, 0.0025 * S);
    const thumbGrommet = markNamedPart(makeMesh('tambourine_thumb_grommet', grommetGeo, matBrass));
    thumbGrommet.rotation.x = Math.PI * 0.5;
    thumbGrommet.position.set(-gripChordW * 0.38, L.shellH * 0.5, L.rOuter + 0.004 * S);
    animGroup.add(thumbGrommet);
    grommetGeo.dispose();

    const gripPlate = markNamedPart(makeMesh(
        'tambourine_grip_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(gripChordW * 0.34, L.shellH * 0.46, 0.008 * S, 0.003 * S, 2, 2.5)),
        matBrass
    ));
    gripPlate.position.set(0, L.shellH * 0.5, L.rOuter + 0.011 * S);
    animGroup.add(gripPlate);

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0095 * S, 0)));
    const gripGem = markNamedPart(makeMesh('tambourine_grip_gem', gemGeo, matGlow, false));
    gripGem.scale.set(1.0, 1.0, 0.62);
    gripGem.position.set(0, L.shellH * 0.5, L.rOuter + 0.015 * S);
    animGroup.add(gripGem);
    gemGeo.dispose();

    const rivetGeo = makeLatheProfile([[0, 0], [0.0042 * S, 0], [0.0045 * S, 0.002 * S], [0.0025 * S, 0.004 * S], [0, 0.0045 * S]], 8);
    for (const sgn of [-1, 1]) {
        const gRivet = makeMesh(`tambourine_grip_rivet_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
        gRivet.rotation.x = Math.PI * 0.5;
        gRivet.position.set(sgn * gripChordW * 0.13, L.shellH * 0.5, L.rOuter + 0.013 * S);
        animGroup.add(gRivet);
    }
    rivetGeo.dispose();

    const tackGeo = makeLatheProfile([
        [0, -0.002 * S],
        [L.rTack * 0.35, -0.002 * S],
        [L.rTack, 0],
        [L.rTack * 0.92, 0.0032 * S],
        [L.rTack * 0.50, 0.0052 * S],
        [0, 0.0058 * S]
    ], 8);
    const tackCount = 12;
    for (let i = 0; i < tackCount; i++) {
        const ang = (i / tackCount) * Math.PI * 2 + 0.14;
        const tx = Math.sin(ang) * (L.rOuter - 0.003 * S);
        const tz = Math.cos(ang) * (L.rOuter - 0.003 * S);
        const tack = makeMesh(`tambourine_tack_${i}`, tackGeo, matBrass);
        tack.position.set(tx, L.shellH - 0.004 * S, tz);
        tack.rotation.set(Math.cos(ang) * 0.42, 0, -Math.sin(ang) * 0.42);
        animGroup.add(tack);
    }
    tackGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0062 * S, 0)));
    for (const [idx, ang] of [Math.PI * 0.5, Math.PI, Math.PI * 1.5].entries()) {
        const stud = makeMesh(`tambourine_stage_stud_${idx}`, studGeo, matGlow, false);
        stud.position.set(Math.sin(ang) * (L.rOuter + 0.001 * S), L.shellH - L.rimBandH * 0.5, Math.cos(ang) * (L.rOuter + 0.001 * S));
        animGroup.add(stud);
    }
    studGeo.dispose();

    if (hasRibbons) {
        const ringAng = L.gripAngle + L.gripSpanRad * 0.40;
        const rx = Math.sin(ringAng) * (L.rOuter + 0.009 * S);
        const rz = Math.cos(ringAng) * (L.rOuter + 0.009 * S);
        const ry = L.shellH * 0.52;

        const tieLoopPts = [];
        for (let k = 0; k < 10; k++) {
            const a = (k / 10) * Math.PI * 2;
            tieLoopPts.push([rx + Math.cos(a) * 0.011 * S * Math.cos(ringAng), ry + Math.sin(a) * 0.011 * S, rz - Math.cos(a) * 0.011 * S * Math.sin(ringAng)]);
        }
        const tieRing = markNamedPart(makeMesh(
            'tambourine_ribbon_ring',
            makeTaperedTube(tieLoopPts, 0.0032 * S, 12, 6, { closed: true }),
            matBrass
        ));
        animGroup.add(tieRing);

        const dirX = Math.sin(ringAng);
        const dirZ = Math.cos(ringAng);
        const tanX = Math.cos(ringAng);
        const tanZ = -Math.sin(ringAng);

        const ribbonSpecs = [
            { name: 'tambourine_ribbon_0', mat: matRibbonA, len: 0.16 * S, spread: -0.025 * S, wave: 0.018 * S, width: 0.016 * S },
            { name: 'tambourine_ribbon_1', mat: matRibbonB, len: 0.19 * S, spread: 0.015 * S, wave: -0.022 * S, width: 0.018 * S },
            { name: 'tambourine_ribbon_2', mat: matRibbonA, len: 0.13 * S, spread: 0.042 * S, wave: 0.014 * S, width: 0.014 * S }
        ];

        for (const rSpec of ribbonSpecs) {
            const pts = [
                [rx, ry, rz],
                [rx + dirX * rSpec.len * 0.28 + tanX * rSpec.spread * 0.4, ry * 0.72, rz + dirZ * rSpec.len * 0.28 + tanZ * rSpec.spread * 0.4],
                [rx + dirX * rSpec.len * 0.62 + tanX * (rSpec.spread + rSpec.wave), 0.016 * S, rz + dirZ * rSpec.len * 0.62 + tanZ * (rSpec.spread + rSpec.wave)],
                [rx + dirX * rSpec.len + tanX * (rSpec.spread - rSpec.wave * 0.5), 0.007 * S, rz + dirZ * rSpec.len + tanZ * (rSpec.spread - rSpec.wave * 0.5)]
            ];
            const rGeo = makeTaperedTube(pts, [rSpec.width * 0.35, rSpec.width, rSpec.width * 0.92, rSpec.width * 0.55], 12, 6, {
                profile: 'ribbon',
                aspect: 0.16,
                normalHint: [0, 1, 0]
            });
            const ribbonMesh = makeMesh(rSpec.name, rGeo, rSpec.mat);
            animGroup.add(ribbonMesh);
        }
    }

    addSocket('grip', animGroup, [0, L.shellH * 0.5, L.rMid], [0, 0, 0], { provides: 'tool' });
    addSocket('top_stack', animGroup, [0, L.shellH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(bodyNodes, { name: 'col_tambourine_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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
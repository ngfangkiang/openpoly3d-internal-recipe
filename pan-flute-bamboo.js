// Asset: pan_flute_bamboo | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted bamboo pan flute with graduated culm pipes, botanical nodes, curved hardwood binding rails, rattan lashing, silk tassel & optional display cradle.

export const meta = {
    id: 'pan_flute_bamboo',
    name: 'Artisan Bamboo Pan Flute',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_prop', 'showcase_display'],
    sceneTags: ['pan_flute', 'bamboo', 'music', 'instrument', 'folk', 'woodcraft', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_bamboo', options: ['golden_bamboo', 'jade_shoot', 'smoked_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pipeCount: { type: 'number', group: 'structure', default: 11, min: 7, max: 15, step: 2 },
        curveArc: { type: 'number', group: 'proportion', default: 0.18, min: 0.0, max: 0.35, step: 0.05 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Folk Flute', values: { colorway: 'golden_bamboo', accentColor: '', pipeCount: 11, curveArc: 0.18, hasDisplayStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Jade Flute', values: { colorway: 'jade_shoot', accentColor: '', pipeCount: 7, curveArc: 0.05, hasDisplayStand: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Concert 15-Pipe Set', values: { colorway: 'smoked_amber', accentColor: '', pipeCount: 15, curveArc: 0.30, hasDisplayStand: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Lantern Stage Glow', values: { colorway: 'golden_bamboo', accentColor: '#FF9E2C', pipeCount: 11, curveArc: 0.25, hasDisplayStand: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Straight Concert Row', values: { colorway: 'smoked_amber', accentColor: '#00E5FF', pipeCount: 13, curveArc: 0.0, hasDisplayStand: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bamboo_shakuhachi_flute', 'wooden_music_stand', 'artisan_acoustic_guitar', 'stage_condenser_mic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_bamboo', 'jade_shoot', 'smoked_amber'], 'golden_bamboo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pipeCountRaw = clampInt(options.pipeCount, 7, 15, 11);
    const pipeCount = pipeCountRaw % 2 === 0 ? Math.min(15, pipeCountRaw + 1) : pipeCountRaw;
    const curveArc = clamp(options.curveArc, 0.0, 0.35, 0.18);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, pipeCount, curveArc, hasDisplayStand, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_bamboo: {
            bamboo: '#D9B166', node: '#9B7336', barWood: '#5E3820',
            cord: '#C93B4B', brass: '#D4A24C', bore: '#2B1D12', glow: '#FF9E2C'
        },
        jade_shoot: {
            bamboo: '#7FA860', node: '#4B6B38', barWood: '#4A3424',
            cord: '#E2C285', brass: '#C8B06A', bore: '#1F2B1A', glow: '#76FF9B'
        },
        smoked_amber: {
            bamboo: '#9E6234', node: '#5C3218', barWood: '#342218',
            cord: '#2F6FD6', brass: '#DFAD52', bore: '#1F140D', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_bamboo;
    const accentHex = resolveHex(accentColor, pal.cord);
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBass = 0.0145 * S;
    const rTreble = 0.0098 * S;
    const pipeGapOverlap = 0.0014 * S;
    const standLiftY = hasDisplayStand ? 0.056 * S : 0.0;
    const maxPipeH = 0.31 * S;
    const minPipeH = 0.115 * S;
    const topY = standLiftY + maxPipeH;

    const L = strictLayout({
        S,
        pipeCount,
        rBass,
        rTreble,
        pipeGapOverlap,
        standLiftY,
        maxPipeH,
        minPipeH,
        topY,
        arcDepth: curveArc * 0.22 * S,
        upperBarY: topY - 0.068 * S,
        barThickH: 0.022 * S,
        barDepth: 0.011 * S,
        plinthH: 0.030 * S,
        plinthD: 0.115 * S,
        smoothness: roleProfile ? Math.min(2.6, Math.max(2.2, roleProfile.smoothness)) : 2.4
    });

    const matBamboo = makeMat('mat_bamboo_culm', 'wood_natural', {
        color: pal.bamboo, roughness: 0.44, metalness: 0.03,
        microTexture: true, microKind: 'wood', normalScale: 0.45,
        weathering: 'subtle', aoBottom: 0.80, aoTop: 1.03
    });
    const matNode = makeMat('mat_bamboo_node', 'secondary_trim', {
        color: pal.node, roughness: 0.68, metalness: 0.02,
        microTexture: true, microKind: 'bark', normalScale: 0.55
    });
    const matBore = makeMat('mat_pipe_bore', 'primary_surface', {
        color: pal.bore, roughness: 0.90, metalness: 0.0
    });
    const matBarWood = makeMat('mat_binding_wood', 'wood_natural', {
        color: pal.barWood, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood', normalScale: 0.60,
        weathering: 'subtle'
    });
    const matCord = makeMat('mat_rattan_cord', 'cloth_accent', {
        color: accentHex, roughness: 0.86, metalness: 0.0,
        microTexture: true, microKind: 'woven_basket', normalScale: 0.70
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matInlay = makeMat('mat_acoustic_inlay', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalCrestMat = makeCanvasDecal('mat_flute_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2212';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E4B860';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E4B860';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAMBOO PAN FLUTE', w * 0.5, h * 0.42, w - 48);
        ctx.fillStyle = '#F5DFAA';
        ctx.font = '600 24px sans-serif';
        ctx.fillText('HANDCRAFTED FOLK SERIES', w * 0.5, h * 0.74, w - 56);
    }, {
        width: 512, height: 160, roughness: 0.34, metalness: 0.22,
        transparent: false,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_bamboo;
        const cHex = rHex(applied.accentColor, p.cord);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bamboo_culm) matByName.mat_bamboo_culm.color.set(p.bamboo);
        if (matByName.mat_bamboo_node) matByName.mat_bamboo_node.color.set(p.node);
        if (matByName.mat_pipe_bore) matByName.mat_pipe_bore.color.set(p.bore);
        if (matByName.mat_binding_wood) matByName.mat_binding_wood.color.set(p.barWood);
        if (matByName.mat_rattan_cord) matByName.mat_rattan_cord.color.set(cHex);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_acoustic_inlay) {
            matByName.mat_acoustic_inlay.color.set(gHex);
            setDayEmissive(matByName.mat_acoustic_inlay, gHex, 0.18);
            setNightEmissive(matByName.mat_acoustic_inlay, gHex, 1.55);
        }
        if (matByName.mat_flute_crest_decal) {
            setNightEmissive(matByName.mat_flute_crest_decal, gHex, 0.35);
        }
    });

    const fluteGroup = markNamedPart(makeGroup('pan_flute_body'));
    animGroup.add(fluteGroup);

    const pipeSpecs = [];
    let cursorX = 0;
    for (let i = 0; i < L.pipeCount; i++) {
        const t = L.pipeCount > 1 ? i / (L.pipeCount - 1) : 0.5;
        const rPipe = L.rBass + (L.rTreble - L.rBass) * t;
        const len = L.minPipeH + (L.maxPipeH - L.minPipeH) * Math.pow(1 - t, 1.32);
        if (i > 0) {
            cursorX += pipeSpecs[i - 1].rPipe + rPipe - L.pipeGapOverlap;
        }
        pipeSpecs.push({ i, t, rPipe, len, xRaw: cursorX });
    }
    const midX = (pipeSpecs[0].xRaw + pipeSpecs[pipeSpecs.length - 1].xRaw) * 0.5;
    for (const p of pipeSpecs) {
        p.x = p.xRaw - midX;
        const u = p.t - 0.5;
        p.z = L.arcDepth * (4 * u * u - 0.5);
        p.yBot = L.topY - p.len;
        p.yTop = L.topY;
    }

    const totalSpanW = (pipeSpecs[pipeSpecs.length - 1].x + pipeSpecs[pipeSpecs.length - 1].rPipe)
        - (pipeSpecs[0].x - pipeSpecs[0].rPipe);
    const pipeSegs = lodSeg(14, 10);
    const plugSegs = lodSeg(10, 8);

    for (const p of pipeSpecs) {
        const rOut = p.rPipe;
        const rIn = rOut * 0.68;
        const rNode = rOut * 1.11;
        const len = p.len;
        const n1 = len * (0.34 + 0.05 * ((p.i % 3) - 1));
        const hasUpperNode = len > 0.20 * S;
        const n2 = len * 0.68;
        const nh = 0.0045 * S;

        const profile = [
            [0, 0],
            [rOut * 0.86, 0],
            [rOut * 0.98, 0.005 * S],
            [rOut, Math.max(0.012 * S, n1 - nh * 1.6)],
            [rNode, n1 - nh * 0.35],
            [rOut * 0.96, n1],
            [rNode * 0.99, n1 + nh * 0.35],
            [rOut, n1 + nh * 1.6]
        ];
        if (hasUpperNode && n2 < len - 0.032 * S) {
            profile.push(
                [rOut, n2 - nh * 1.6],
                [rNode, n2 - nh * 0.35],
                [rOut * 0.96, n2],
                [rNode * 0.99, n2 + nh * 0.35],
                [rOut, n2 + nh * 1.6]
            );
        }
        profile.push(
            [rOut, len - 0.004 * S],
            [rOut * 0.92, len],
            [rIn, len - 0.002 * S],
            [rIn * 0.92, len - 0.018 * S],
            [0, len - 0.018 * S]
        );

        const pipeGeo = makeLatheProfile(profile, pipeSegs);
        const pipeMesh = makeMesh(`bamboo_pipe_${p.i + 1}`, pipeGeo, matBamboo);
        pipeMesh.position.set(p.x, p.yBot, p.z);
        if (p.i === 0 || p.i === pipeSpecs.length - 1 || p.i === Math.floor(pipeSpecs.length / 2)) {
            markNamedPart(pipeMesh);
        }
        fluteGroup.add(pipeMesh);

        const boreGeo = makeLatheProfile([
            [0, 0], [rIn * 0.96, 0], [rIn * 0.96, 0.005 * S], [0, 0.005 * S]
        ], plugSegs);
        const boreMesh = makeMesh(`bamboo_bore_${p.i + 1}`, boreGeo, matBore, false);
        boreMesh.position.set(p.x, p.yTop - 0.015 * S, p.z);
        fluteGroup.add(boreMesh);

        const capGeo = makeLatheProfile([
            [0, 0], [rOut * 0.88, 0], [rOut * 1.03, 0.004 * S],
            [rOut * 1.03, 0.011 * S], [rOut * 0.96, 0.014 * S], [0, 0.014 * S]
        ], plugSegs);
        const capMesh = makeMesh(`bamboo_plug_${p.i + 1}`, capGeo, p.i % 2 === 0 ? matNode : matBrass);
        capMesh.position.set(p.x, p.yBot - 0.002 * S, p.z);
        fluteGroup.add(capMesh);
    }

    const buildRailPoints = (zSign, isLower) => {
        const pts = [];
        for (let i = 0; i < pipeSpecs.length; i++) {
            const p = pipeSpecs[i];
            const yRail = isLower
                ? p.yBot + Math.min(0.055 * S, p.len * 0.34)
                : L.upperBarY;
            const zOff = p.z + zSign * (p.rPipe + L.barDepth * 0.42);
            pts.push([p.x, yRail, zOff]);
        }
        const first = pts[0];
        const last = pts[pts.length - 1];
        pts.unshift([first[0] - 0.014 * S, first[1], first[2]]);
        pts.push([last[0] + 0.014 * S, last[1], last[2]]);
        return pts;
    };

    const railConfigs = [
        { name: 'binding_rail_upper_front', zSign: 1, isLower: false },
        { name: 'binding_rail_upper_back', zSign: -1, isLower: false },
        { name: 'binding_rail_lower_front', zSign: 1, isLower: true },
        { name: 'binding_rail_lower_back', zSign: -1, isLower: true }
    ];
    for (const rc of railConfigs) {
        const pts = buildRailPoints(rc.zSign, rc.isLower);
        const railGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, L.barThickH * 0.56, lodSeg(20, 12), lodSeg(10, 8), {
            profile: 'd_trim',
            aspect: 0.65,
            normalHint: [0, 1, 0],
            capEnds: true
        }));
        const railMesh = markNamedPart(makeMesh(rc.name, railGeo, matBarWood));
        fluteGroup.add(railMesh);
    }

    for (let i = 0; i < pipeSpecs.length; i++) {
        const isEnd = i === 0 || i === pipeSpecs.length - 1;
        if (!isEnd && i % 2 !== 0) continue;
        const p = pipeSpecs[i];
        const zSpan = p.rPipe + L.barDepth * 0.92;
        const yUp = L.upperBarY;
        const yLow = p.yBot + Math.min(0.055 * S, p.len * 0.34);
        for (const [tag, yVal] of [['up', yUp], ['low', yLow]]) {
            const loopPts = [
                [p.x, yVal + L.barThickH * 0.56, p.z + zSpan],
                [p.x, yVal - L.barThickH * 0.56, p.z + zSpan],
                [p.x, yVal - L.barThickH * 0.56, p.z - zSpan],
                [p.x, yVal + L.barThickH * 0.56, p.z - zSpan]
            ];
            const lashGeo = makeTaperedTube(loopPts, 0.0038 * S, lodSeg(14, 10), lodSeg(6, 6), {
                closed: true, profile: 'round'
            });
            const lashMesh = makeMesh(`rattan_lashing_${tag}_${i + 1}`, lashGeo, matCord);
            fluteGroup.add(lashMesh);
        }
    }

    const midPipe = pipeSpecs[Math.floor(pipeSpecs.length / 2)];
    for (const zSign of [1, -1]) {
        const faceTag = zSign > 0 ? 'front' : 'back';
        const bossW = Math.min(0.088 * S, totalSpanW * 0.42);
        const bossH = L.barThickH * 1.48;
        const bossD = 0.011 * S;
        const bossZ = midPipe.z + zSign * (midPipe.rPipe + L.barDepth * 0.85);
        const bossMesh = markNamedPart(makeMesh(
            `medallion_boss_${faceTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(bossW, bossH, bossD, 0.004 * S, 2, L.smoothness)),
            matBrass
        ));
        bossMesh.position.set(midPipe.x, L.upperBarY, bossZ);
        fluteGroup.add(bossMesh);

        const gemGeo = makeLatheProfile([
            [0, 0], [0.0075 * S, 0], [0.0085 * S, 0.003 * S], [0.004 * S, 0.006 * S], [0, 0.0065 * S]
        ], 10);
        const gemMesh = makeMesh(`acoustic_inlay_${faceTag}`, gemGeo, matInlay, false);
        gemMesh.rotation.x = zSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        gemMesh.position.set(midPipe.x, L.upperBarY, bossZ + zSign * (bossD * 0.42));
        fluteGroup.add(gemMesh);

        for (const rx of [-1, 1]) {
            const riv = makeMesh(
                `boss_rivet_${faceTag}_${rx > 0 ? 'r' : 'l'}`,
                new THREE.SphereGeometry(0.0036 * S, 8, 6),
                matBrass
            );
            riv.position.set(midPipe.x + rx * (bossW * 0.36), L.upperBarY, bossZ + zSign * (bossD * 0.45));
            fluteGroup.add(riv);
        }
    }

    const bassPipe = pipeSpecs[0];
    const eyeletX = bassPipe.x - bassPipe.rPipe - 0.012 * S;
    const eyeletY = L.upperBarY;
    const eyeletZ = bassPipe.z;
    const eyeletRing = markNamedPart(makeMesh(
        'tassel_eyelet_ring',
        new THREE.TorusGeometry(0.008 * S, 0.0024 * S, 8, 12),
        matBrass
    ));
    eyeletRing.position.set(eyeletX, eyeletY, eyeletZ);
    fluteGroup.add(eyeletRing);

    const tasselHangY = Math.max(L.standLiftY + 0.055 * S, eyeletY - 0.135 * S);
    const cordPts = [
        [eyeletX, eyeletY - 0.005 * S, eyeletZ],
        [eyeletX - 0.008 * S, (eyeletY + tasselHangY) * 0.55, eyeletZ + 0.005 * S],
        [eyeletX - 0.006 * S, tasselHangY + 0.032 * S, eyeletZ + 0.004 * S]
    ];
    const tasselCord = makeMesh(
        'tassel_cord',
        makeTaperedTube(cordPts, 0.0026 * S, 10, 6, { capEnds: true }),
        matCord
    );
    fluteGroup.add(tasselCord);

    const beadGeo = makeLatheProfile([
        [0, 0], [0.005 * S, 0.002 * S], [0.0085 * S, 0.007 * S],
        [0.005 * S, 0.012 * S], [0, 0.014 * S]
    ], 10);
    const tasselBead = makeMesh('tassel_bead', beadGeo, matBrass);
    tasselBead.position.set(eyeletX - 0.006 * S, tasselHangY + 0.020 * S, eyeletZ + 0.004 * S);
    fluteGroup.add(tasselBead);

    const bellGeo = makeLatheProfile([
        [0, 0], [0.0125 * S, 0.002 * S], [0.011 * S, 0.014 * S],
        [0.0075 * S, 0.028 * S], [0.0055 * S, 0.034 * S], [0, 0.036 * S]
    ], 12);
    const tasselBell = markNamedPart(makeMesh('tassel_silk_skirt', bellGeo, matCord));
    tasselBell.position.set(eyeletX - 0.006 * S, tasselHangY - 0.014 * S, eyeletZ + 0.004 * S);
    fluteGroup.add(tasselBell);

    if (hasDisplayStand) {
        const standGroup = markNamedPart(makeGroup('display_cradle_stand'));
        animGroup.add(standGroup);

        const plinthW = totalSpanW + 0.068 * S;
        const plinth = markNamedPart(makeMesh(
            'stand_plinth_base',
            bakeConvexEdgeHighlight(makeRoundedBox(plinthW, L.plinthH, L.plinthD, 0.008 * S, 2, L.smoothness)),
            matBarWood
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        standGroup.add(plinth);

        const plinthStep = makeMesh(
            'stand_plinth_trim',
            makeRoundedBox(plinthW - 0.016 * S, 0.010 * S, L.plinthD - 0.016 * S, 0.004 * S, 2, L.smoothness),
            matNode
        );
        plinthStep.position.set(0, L.plinthH + 0.004 * S, 0);
        standGroup.add(plinthStep);

        const leftIdx = Math.max(1, Math.floor(pipeSpecs.length * 0.20));
        const rightIdx = Math.min(pipeSpecs.length - 2, Math.floor(pipeSpecs.length * 0.78));
        const cradlePairs = [
            { tag: 'l', p: pipeSpecs[leftIdx] },
            { tag: 'r', p: pipeSpecs[rightIdx] }
        ];

        for (const cp of cradlePairs) {
            const seatY = cp.p.yBot + 0.014 * S;
            const postH = Math.max(0.055 * S, seatY - L.plinthH + 0.018 * S);
            const halfD = L.plinthD * 0.36;
            const notchW = cp.p.rPipe + 0.005 * S;
            const notchDepth = 0.018 * S;
            const shape2D = [
                [-halfD, 0],
                [halfD, 0],
                [halfD * 0.78, postH],
                [notchW, postH],
                [notchW * 0.85, postH - notchDepth],
                [-notchW * 0.85, postH - notchDepth],
                [-notchW, postH],
                [-halfD * 0.78, postH]
            ];
            const postGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shape2D, 0.018 * S, 0.003 * S, {
                axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2
            }));
            const postMesh = markNamedPart(makeMesh(`stand_cradle_post_${cp.tag}`, postGeo, matBarWood));
            postMesh.position.set(cp.p.x, L.plinthH - 0.004 * S, cp.p.z);
            standGroup.add(postMesh);

            const padMesh = makeMesh(
                `stand_felt_pad_${cp.tag}`,
                makeRoundedBox(0.020 * S, 0.007 * S, notchW * 1.9, 0.002 * S, 1, 2.4),
                matCord
            );
            padMesh.position.set(cp.p.x, L.plinthH - 0.004 * S + postH - notchDepth + 0.003 * S, cp.p.z);
            standGroup.add(padMesh);
        }

        const pL = cradlePairs[0].p;
        const pR = cradlePairs[1].p;
        const railY = L.plinthH + 0.022 * S;
        makeStrutBetween(
            'stand_cross_stretcher',
            [pL.x, railY, pL.z],
            [pR.x, railY, pR.z],
            0.0075 * S,
            matBrass,
            { parent: standGroup, embed: 0.010 * S }
        );

        const plaqueW = Math.min(0.115 * S, plinthW * 0.48);
        const plaqueH = L.plinthH * 0.68;
        const plaqueFrame = markNamedPart(makeMesh(
            'stand_nameplate_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.008 * S, 0.0025 * S, 2, 2.4)),
            matBrass
        ));
        mountOnBounds(plaqueFrame, plinth, '+z', 0.002 * S, [0, 0, 0], standGroup);
        mountSurfaceDecal('stand_nameplate_decal', plaqueFrame, decalCrestMat, [plaqueW * 0.88, plaqueH * 0.78], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0025, conformToSurface: 'auto'
        });
    }

    addSocket('mount_base', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'prop_small', accepts: [] });
    addSocket('mouthpiece_center', animGroup, [midPipe.x, L.topY, midPipe.z], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(fluteGroup, { name: 'col_pan_flute_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hasDisplayStand) {
        addAutoCollider(animGroup, { name: 'col_pan_flute_full', type: 'box', parentNode: animGroup, layer: 'prop' });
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
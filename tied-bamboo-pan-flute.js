// Asset: tied_bamboo_pan_flute | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Graduated curved bamboo pipes with carved hardwood clamping slats, woven rattan lashings,
// folk maker's crest decal, resonance gem core, and skinned hanging silk tassel.

export const meta = {
    id: 'tied_bamboo_pan_flute',
    name: 'Tied Bamboo Pan Flute',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'musical_instrument', 'handheld_prop'],
    sceneTags: ['pan_flute', 'bamboo', 'instrument', 'folk', 'music', 'woodcraft', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_bamboo', options: ['golden_bamboo', 'jade_forest', 'crimson_lacquer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pipeCount: { type: 'number', group: 'structure', default: 9, min: 7, max: 11, step: 2 },
        hasTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Harvest Flute', values: { colorway: 'golden_bamboo', accentColor: '', pipeCount: 9, hasTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Traveler 7-Pipe', values: { colorway: 'jade_forest', accentColor: '', pipeCount: 7, hasTassel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Master 11-Pipe', values: { colorway: 'crimson_lacquer', accentColor: '', pipeCount: 11, hasTassel: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Jade Flute', values: { colorway: 'jade_forest', accentColor: '#00E5FF', pipeCount: 9, hasTassel: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Folk 11-Pipe', values: { colorway: 'golden_bamboo', accentColor: '#FF9E2C', pipeCount: 11, hasTassel: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['carved_wooden_ocarina', 'woven_bamboo_lantern', 'traveler_leather_satchel', 'artisan_tea_gourd'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand, lodSeg,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeBonePivot, makeSkinnedTube,
        makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_bamboo', 'jade_forest', 'crimson_lacquer'], 'golden_bamboo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pipeCount = clampInt(options.pipeCount, 7, 11, 9);
    const hasTassel = options.hasTassel !== undefined ? Boolean(options.hasTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, pipeCount, hasTassel, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const PALETTES = {
        golden_bamboo: {
            bambooA: '#D8B268', bambooB: '#C4964B', slat: '#6E4726', cord: '#B9925B',
            brass: '#D4A24C', tassel: '#C93B4B', gem: '#2FA88F', bore: '#3D2614'
        },
        jade_forest: {
            bambooA: '#7FA86A', bambooB: '#658F53', slat: '#4F3A26', cord: '#C7AD7F',
            brass: '#C9A85B', tassel: '#2F6FD6', gem: '#42E6B8', bore: '#2B3322'
        },
        crimson_lacquer: {
            bambooA: '#B84A39', bambooB: '#963528', slat: '#3A231E', cord: '#D6B87C',
            brass: '#E2B452', tassel: '#E69F38', gem: '#FF9E2C', bore: '#2A1410'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_bamboo;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        pipeCount,
        hMax: 0.42 * S,
        hMin: 0.19 * S,
        topY: 0.42 * S,
        pipePitch: 0.0365 * S,
        rPipeBase: 0.0168 * S,
        arcDepth: 0.028 * S,
        slatH: 0.022 * S,
        slatD: 0.011 * S,
        rCord: 0.0046 * S,
        upperBarY: 0.318 * S,
        lowerBarOffset: 0.056 * S,
        rRing: 0.014 * S,
        tasselLen: 0.165 * S
    });

    const matBambooA = makeMat('mat_bamboo_primary', 'wood_natural', {
        color: pal.bambooA, roughness: 0.50, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matBambooB = makeMat('mat_bamboo_toasted', 'wood_natural', {
        color: pal.bambooB, roughness: 0.56, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matSlat = makeMat('mat_slat_wood', 'secondary_trim', {
        color: pal.slat, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matCord = makeMat('mat_hemp_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matTassel = makeMat('mat_tassel_silk', 'cloth_accent', {
        color: pal.tassel, roughness: 0.62, metalness: 0.04, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matBore = makeMat('mat_pipe_bore', 'stone_mineral', {
        color: pal.bore, roughness: 0.90, metalness: 0.0, microKind: 'cork'
    });
    const matGem = makeMat('mat_charm_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalMat = makeCanvasDecal('mat_flute_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#4A2E19';
        ctx.beginPath();
        ctx.roundRect(12, 12, w - 24, h - 24, 24);
        ctx.fill();
        ctx.strokeStyle = '#E2B452';
        ctx.lineWidth = 10;
        ctx.stroke();

        ctx.strokeStyle = '#F6DFA4';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.50);
        ctx.lineTo(w * 0.78, h * 0.50);
        ctx.stroke();

        for (let k = -2; k <= 2; k++) {
            const bx = w * 0.5 + k * 28;
            const bh = 28 + (2 - k) * 9;
            ctx.fillStyle = '#E6B84C';
            ctx.fillRect(bx - 6, h * 0.50 - bh * 0.5, 12, bh);
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAMBOO', w * 0.5, h * 0.80, w * 0.72);
    }, { width: 256, height: 160, roughness: 0.45, metalness: 0.12, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_bamboo;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_bamboo_primary) matByName.mat_bamboo_primary.color.set(p.bambooA);
        if (matByName.mat_bamboo_toasted) matByName.mat_bamboo_toasted.color.set(p.bambooB);
        if (matByName.mat_slat_wood) matByName.mat_slat_wood.color.set(p.slat);
        if (matByName.mat_hemp_cord) matByName.mat_hemp_cord.color.set(p.cord);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_tassel_silk) matByName.mat_tassel_silk.color.set(p.tassel);
        if (matByName.mat_pipe_bore) matByName.mat_pipe_bore.color.set(p.bore);
        if (matByName.mat_charm_gem) {
            matByName.mat_charm_gem.color.set(g);
            setDayEmissive(matByName.mat_charm_gem, g, 0.18);
            setNightEmissive(matByName.mat_charm_gem, g, 1.35);
        }
    });

    const pipeSpanW = (L.pipeCount - 1) * L.pipePitch;
    const evalPipeLayout = (u) => {
        const x = -pipeSpanW * 0.5 + u * pipeSpanW;
        const z = -L.arcDepth * (1 - Math.pow(2 * u - 1, 2));
        const h = L.hMin + (L.hMax - L.hMin) * Math.pow(1 - u, 1.28);
        const r = L.rPipeBase * (1.10 - 0.22 * u);
        const topY = L.topY - u * 0.006 * S;
        const botY = topY - h;
        return { x, z, h, r, topY, botY };
    };

    const pipes = [];
    for (let i = 0; i < L.pipeCount; i++) {
        const u = L.pipeCount > 1 ? i / (L.pipeCount - 1) : 0.5;
        pipes.push({ idx: i, u, ...evalPipeLayout(u) });
    }

    const pipeSeg = lodSeg(14, 10);
    for (const p of pipes) {
        const rOut = p.r;
        const rIn = p.r * 0.68;
        const rNode = p.r * 1.075;
        const boreDepth = Math.min(0.032 * S, p.h * 0.22);
        const nodeY1 = p.botY + p.h * 0.44;
        const nodeY2 = p.botY + p.h * 0.78;
        const pairs = [
            [0, p.botY + 0.006 * S],
            [rOut * 0.88, p.botY + 0.006 * S],
            [rOut, p.botY + 0.014 * S],
            [rOut * 0.99, nodeY1 - 0.010 * S],
            [rNode, nodeY1],
            [rOut * 0.99, nodeY1 + 0.010 * S]
        ];
        if (p.h > 0.27 * S) {
            pairs.push([rOut * 0.99, nodeY2 - 0.009 * S], [rNode * 0.99, nodeY2], [rOut * 0.99, nodeY2 + 0.009 * S]);
        }
        pairs.push(
            [rOut * 1.01, p.topY - 0.008 * S],
            [rOut * 0.94, p.topY],
            [rIn, p.topY - 0.003 * S],
            [rIn * 0.92, p.topY - boreDepth],
            [0, p.topY - boreDepth]
        );
        const pipeGeo = makeLatheProfile(pairs, pipeSeg);
        const pipeMesh = makeMesh(`bamboo_pipe_${p.idx + 1}`, pipeGeo, p.idx % 2 === 0 ? matBambooA : matBambooB);
        pipeMesh.position.set(p.x, 0, p.z);
        pipeMesh.rotation.y = (rand() - 0.5) * 0.06;
        animGroup.add(p.idx === 0 || p.idx === L.pipeCount - 1 ? markNamedPart(pipeMesh) : pipeMesh);
        pipeGeo.dispose();

        const plugGeo = makeLatheProfile([
            [0, p.botY],
            [rOut * 0.86, p.botY],
            [rOut * 0.93, p.botY + 0.012 * S],
            [0, p.botY + 0.012 * S]
        ], lodSeg(10, 8));
        const plugMesh = makeMesh(`pipe_cork_plug_${p.idx + 1}`, plugGeo, matBore);
        plugMesh.position.set(p.x, 0, p.z);
        animGroup.add(plugMesh);
        plugGeo.dispose();
    }

    const rMaxSlat = L.rPipeBase * 1.08;
    const zSlatOff = rMaxSlat + L.slatD * 0.42;

    const buildCrossbarPair = (tag, evalBarY) => {
        for (const side of ['front', 'back']) {
            const sgn = side === 'front' ? 1 : -1;
            const pts = [];
            const samples = 9;
            for (let k = 0; k <= samples; k++) {
                const u = -0.055 + (k / samples) * 1.11;
                const uClamped = Math.max(0, Math.min(1, u));
                const base = evalPipeLayout(uClamped);
                const xExt = u < 0 ? base.x - 0.022 * S : (u > 1 ? base.x + 0.022 * S : base.x);
                pts.push([xExt, evalBarY(uClamped), base.z + sgn * zSlatOff]);
            }
            const slatGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, L.slatH * 0.5, lodSeg(18, 12), 8, {
                profile: 'rect', aspect: L.slatD / L.slatH, normalHint: [0, 0, 1], capEnds: true
            }));
            const slatMesh = makeMesh(`clamping_slat_${tag}_${side}`, slatGeo, matSlat);
            animGroup.add(markNamedPart(slatMesh));
            slatGeo.dispose();
        }

        const endUList = [0, 1];
        for (const [ei, eu] of endUList.entries()) {
            const ep = evalPipeLayout(eu);
            const ex = eu === 0 ? ep.x - L.rPipeBase * 1.18 - 0.008 * S : ep.x + L.rPipeBase * 1.18 + 0.008 * S;
            const ey = evalBarY(eu);
            const clipD = zSlatOff * 2 + L.slatD * 1.32;
            const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.015 * S, L.slatH * 1.24, clipD, 0.0035 * S, 2, 2.3));
            const clipMesh = makeMesh(`brass_end_ferrule_${tag}_${ei === 0 ? 'l' : 'r'}`, clipGeo, matBrass);
            clipMesh.position.set(ex, ey, ep.z);
            animGroup.add(clipMesh);
            clipGeo.dispose();

            const rivetGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
            for (const rsgn of [1, -1]) {
                const riv = makeMesh(`ferrule_rivet_${tag}_${ei}_${rsgn > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
                riv.position.set(ex, ey, ep.z + rsgn * (clipD * 0.5 + 0.001 * S));
                animGroup.add(riv);
            }
            rivetGeo.dispose();
        }
    };

    const evalUpperY = () => L.upperBarY;
    const evalLowerY = (u) => evalPipeLayout(u).botY + L.lowerBarOffset;

    buildCrossbarPair('upper', evalUpperY);
    buildCrossbarPair('lower', evalLowerY);

    const buildRattanLashings = (tag, evalBarY) => {
        const zWrap = zSlatOff + L.slatD * 0.62;
        const yWrap = L.slatH * 0.58;
        for (let i = 0; i < L.pipeCount - 1; i++) {
            const pA = pipes[i];
            const pB = pipes[i + 1];
            const uMid = (pA.u + pB.u) * 0.5;
            const mx = (pA.x + pB.x) * 0.5;
            const mz = (pA.z + pB.z) * 0.5;
            const my = evalBarY(uMid);
            const loopPts = [
                [mx, my + yWrap, mz + zWrap],
                [mx, my, mz + zWrap * 1.06],
                [mx, my - yWrap, mz + zWrap],
                [mx, my - yWrap * 1.06, mz],
                [mx, my - yWrap, mz - zWrap],
                [mx, my, mz - zWrap * 1.06],
                [mx, my + yWrap, mz - zWrap],
                [mx, my + yWrap * 1.06, mz]
            ];
            const loopGeo = makeTaperedTube(loopPts, L.rCord, lodSeg(12, 8), 6, { profile: 'round', closed: true });
            const loopMesh = makeMesh(`rattan_lashing_${tag}_${i + 1}`, loopGeo, matCord);
            animGroup.add(loopMesh);
            loopGeo.dispose();
        }
    };

    buildRattanLashings('upper', evalUpperY);
    buildRattanLashings('lower', evalLowerY);

    const midPipe = pipes[Math.floor(L.pipeCount * 0.5)];
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.044 * S, 0.012 * S, 0.004 * S, 2, 2.3));
    const plaqueMesh = makeMesh('flute_crest_plaque', plaqueGeo, matSlat);
    plaqueMesh.position.set(midPipe.x, L.upperBarY, midPipe.z + zSlatOff + L.slatD * 0.5 + 0.004 * S);
    animGroup.add(markNamedPart(plaqueMesh));
    plaqueGeo.dispose();

    mountSurfaceDecal('flute_crest_mark', plaqueMesh, decalMat, [0.062 * S, 0.036 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    const corePivot = makeBonePivot('core_pivot', animGroup, [midPipe.x, L.upperBarY + 0.028 * S, midPipe.z + zSlatOff + L.slatD * 0.56], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    });
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.014 * S, 0.005 * S], [0.010 * S, 0.007 * S], [0, 0.007 * S]
    ], 12));
    const bezelMesh = makeMesh('acoustic_gem_bezel', bezelGeo, matBrass);
    bezelMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(bezelMesh);
    bezelGeo.dispose();

    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.0105 * S, 1));
    const gemMesh = makeMesh('acoustic_resonance_gem', gemGeo, matGem, false);
    gemMesh.position.set(0, 0, 0.007 * S);
    gemMesh.scale.set(1.0, 1.0, 0.65);
    corePivot.add(markNamedPart(gemMesh));
    gemGeo.dispose();

    if (hasTassel) {
        const leftPipe = pipes[0];
        const ringX = leftPipe.x - L.rPipeBase * 1.18 - 0.018 * S;
        const ringY = L.upperBarY - 0.004 * S;
        const ringZ = leftPipe.z;
        const ringPts = [];
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            ringPts.push([ringX + Math.cos(a) * L.rRing, ringY + Math.sin(a) * L.rRing, ringZ]);
        }
        const ringGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, 0.0032 * S, 12, 6, { profile: 'round', closed: true }));
        animGroup.add(markNamedPart(makeMesh('tassel_brass_ring', ringGeo, matBrass)));
        ringGeo.dispose();

        const tasselAnchorX = ringX - L.rRing * 0.55;
        const tasselAnchorY = ringY - L.rRing * 0.92;
        const tasselPivot = makeBonePivot('tassel_pivot', animGroup, [tasselAnchorX, tasselAnchorY, ringZ], {
            role: 'cloth_chain', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-28, 28], z: [-24, 34] }
        });

        const cordPts = [
            [0, 0, 0],
            [-0.008 * S, -L.tasselLen * 0.34, 0.003 * S],
            [-0.014 * S, -L.tasselLen * 0.68, 0.005 * S],
            [-0.017 * S, -L.tasselLen, 0.004 * S]
        ];
        const tasselRig = makeSkinnedTube('tassel_braid_cord', cordPts, [0.0042 * S, 0.0038 * S, 0.0038 * S, 0.0044 * S], matCord, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true, tubularSeg: 12, radialSeg: 6
        });

        const beadGeo = makeFaceted(new THREE.OctahedronGeometry(0.0135 * S, 1));
        const beadMesh = makeMesh('tassel_charm_bead', beadGeo, matGem, false);
        beadMesh.position.set(0, -0.012 * S, 0);
        tasselRig.bones[1].add(markNamedPart(beadMesh));
        beadGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.006 * S], [0.009 * S, 0.006 * S], [0.013 * S, -0.008 * S], [0.011 * S, -0.016 * S], [0, -0.016 * S]
        ], 10));
        const capMesh = makeMesh('tassel_brass_bell', capGeo, matBrass);
        capMesh.position.set(...tasselRig.tipLocalPos);
        tasselRig.tipBone.add(capMesh);
        capGeo.dispose();

        const skirtGeo = makeLatheProfile([
            [0, -0.014 * S], [0.010 * S, -0.014 * S], [0.018 * S, -0.056 * S],
            [0.022 * S, -0.088 * S], [0.012 * S, -0.092 * S], [0, -0.086 * S]
        ], 12);
        const skirtMesh = makeMesh('tassel_silk_fringe', skirtGeo, matTassel);
        skirtMesh.position.set(...tasselRig.tipLocalPos);
        tasselRig.tipBone.add(markNamedPart(skirtMesh));
        skirtGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.topY * 0.54, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('grip', animGroup, [0, L.upperBarY, 0], [0, 0, 0], { provides: 'tool' });
    addAutoCollider(animGroup, { name: 'col_pan_flute_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
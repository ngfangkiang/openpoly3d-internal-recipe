// Asset: bard_pan_flute | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'bard_pan_flute',
    name: 'Bard Pan Flute',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'musical_instrument', 'bard_relic'],
    sceneTags: ['pan_flute', 'flute', 'instrument', 'music', 'bard', 'bamboo', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bamboo_gold', options: ['bamboo_gold', 'ebony_silver', 'autumn_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pipeCount: { type: 'number', group: 'structure', default: 9, min: 7, max: 11, step: 2 },
        arcCurve: { type: 'number', group: 'proportion', default: 0.14, min: 0.06, max: 0.24, step: 0.04 },
        hasTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Bamboo Pan Flute', values: { colorway: 'bamboo_gold', accentColor: '', pipeCount: 9, arcCurve: 0.14, hasTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Traveler 7-Pipe Flute', values: { colorway: 'autumn_cedar', accentColor: '', pipeCount: 7, arcCurve: 0.06, hasTassel: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Master 11-Pipe Concert Flute', values: { colorway: 'ebony_silver', accentColor: '', pipeCount: 11, arcCurve: 0.22, hasTassel: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Moonlit Bard Relic', values: { colorway: 'ebony_silver', accentColor: '#00E5FF', pipeCount: 9, arcCurve: 0.18, hasTassel: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Cedar Folk 11-Pipe', values: { colorway: 'autumn_cedar', accentColor: '#FF9E2C', pipeCount: 11, arcCurve: 0.10, hasTassel: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['bard_wooden_lute', 'traveler_ocarina_relic', 'artisan_sheet_music_stand', 'stage_bongo_drum_pair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeBonePivot, makeSkinnedTube, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bamboo_gold', 'ebony_silver', 'autumn_cedar'], 'bamboo_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rawPipes = clampInt(options.pipeCount, 7, 11, 9);
    const pipeCount = rawPipes % 2 === 0 ? rawPipes + 1 : rawPipes;
    const arcCurve = clamp(options.arcCurve, 0.06, 0.24, 0.14);
    const hasTassel = options.hasTassel !== undefined ? Boolean(options.hasTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, pipeCount, arcCurve, hasTassel, nightMode, scale: S });

    inferPropVfxRoleProfile({ id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        bamboo_gold: { bamboo: '#D8B372', brace: '#6E4726', cork: '#8F633C', leather: '#5A3A22', metal: '#D4A24C', cloth: '#C93B4B', gem: '#00E5FF', decalBg: '#4A2E17' },
        ebony_silver: { bamboo: '#4B4440', brace: '#2D313A', cork: '#7D5C43', leather: '#3B2F2F', metal: '#B8C4D0', cloth: '#2F6FD6', gem: '#FF3B6B', decalBg: '#1F242D' },
        autumn_cedar: { bamboo: '#B66E3E', brace: '#5B311B', cork: '#9A6E44', leather: '#4B2E1E', metal: '#D9A84E', cloth: '#3B8C5A', gem: '#FF9E2C', decalBg: '#3D2012' }
    };
    const pal = PALETTES[colorway] || PALETTES.bamboo_gold;
    const gemHex = resolveHex(accentColor, pal.gem);

    const rBass = 0.0175 * S;
    const rTreble = 0.0118 * S;
    const pipeGap = 0.0026 * S;
    const rList = [];
    let totalW = 0;
    for (let i = 0; i < pipeCount; i++) {
        const u = pipeCount > 1 ? i / (pipeCount - 1) : 0.5;
        const r = rBass + (rTreble - rBass) * u;
        rList.push(r);
        totalW += r * 2 + (i > 0 ? pipeGap : 0);
    }

    const L = strictLayout({
        S, pipeCount, arcCurve, totalW, rBass, rTreble,
        arcDepth: arcCurve * 0.24 * S,
        topBaseY: 0.43 * S,
        maxPipeLen: 0.335 * S,
        minPipeLen: 0.132 * S,
        yUpperBrace: 0.348 * S,
        yLowerBrace: 0.304 * S,
        standW: Math.max(0.24 * S, totalW * 0.88),
        standH: 0.028 * S,
        standD: 0.135 * S,
        rMedallion: 0.025 * S,
        rGem: 0.011 * S,
        centerY: 0.26 * S
    });

    const matBamboo = makeMat('mat_flute_bamboo', 'wood_natural', { color: pal.bamboo, roughness: 0.68, metalness: 0.02 });
    const matBrace = makeMat('mat_flute_brace', 'primary_surface', { color: pal.brace, roughness: 0.56, metalness: 0.04, microKind: 'wood' });
    const matCork = makeMat('mat_flute_cork', 'wood_natural', { color: pal.cork, roughness: 0.88, metalness: 0.0, microKind: 'cork' });
    const matLeather = makeMat('mat_flute_leather', 'secondary_trim', { color: pal.leather, roughness: 0.82, metalness: 0.02, microKind: 'leather' });
    const matMetal = makeMat('mat_flute_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matCloth = makeMat('mat_flute_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_flute_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_flute_crest_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.022;
        for (let k = 0; k < 8; k++) {
            const a = (k * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.42, cy + Math.sin(a) * r * 0.42);
            ctx.lineTo(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.28)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('♪', cx, cy + h * 0.02, w * 0.45);
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bamboo_gold;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_flute_bamboo) matByName.mat_flute_bamboo.color.set(p.bamboo);
        if (matByName.mat_flute_brace) matByName.mat_flute_brace.color.set(p.brace);
        if (matByName.mat_flute_cork) matByName.mat_flute_cork.color.set(p.cork);
        if (matByName.mat_flute_leather) matByName.mat_flute_leather.color.set(p.leather);
        if (matByName.mat_flute_metal) matByName.mat_flute_metal.color.set(p.metal);
        if (matByName.mat_flute_cloth) matByName.mat_flute_cloth.color.set(p.cloth);
        if (matByName.mat_flute_gem) {
            matByName.mat_flute_gem.color.set(g);
            setDayEmissive(matByName.mat_flute_gem, g, 0.30);
            setNightEmissive(matByName.mat_flute_gem, g, 1.45);
        }
    });

    const pipes = [];
    let curX = -L.totalW * 0.5;
    for (let i = 0; i < L.pipeCount; i++) {
        const r = rList[i];
        const x = curX + r;
        curX += r * 2 + pipeGap;
        const u = L.pipeCount > 1 ? i / (L.pipeCount - 1) : 0.5;
        const sNorm = L.totalW > 0 ? x / (L.totalW * 0.5) : 0;
        const z = L.arcDepth * (1 - sNorm * sNorm);
        const topY = L.topBaseY - 0.015 * S * (sNorm * sNorm);
        const len = L.maxPipeLen * Math.pow(L.minPipeLen / L.maxPipeLen, u);
        const botY = topY - len;
        pipes.push({ i, x, z, r, topY, botY, len, u, sNorm });
    }

    for (const p of pipes) {
        const rIn = p.r * 0.66;
        const boreDepth = Math.min(0.052 * S, p.len * 0.36);
        const n1 = p.len * (0.31 + (rand() - 0.5) * 0.04);
        const n2 = p.len * (0.67 + (rand() - 0.5) * 0.04);
        const pipeGeo = makeLatheProfile([
            [0, 0], [p.r * 0.88, 0], [p.r, 0.007 * S],
            [p.r, n1 - 0.005 * S], [p.r * 1.075, n1], [p.r, n1 + 0.005 * S],
            [p.r, n2 - 0.005 * S], [p.r * 1.065, n2], [p.r, n2 + 0.005 * S],
            [p.r, p.len - 0.006 * S], [p.r * 0.93, p.len], [rIn * 1.08, p.len],
            [rIn, p.len - 0.006 * S], [rIn, p.len - boreDepth], [0, p.len - boreDepth]
        ], 14);
        const pipeMesh = markNamedPart(makeMesh(`flute_pipe_${p.i + 1}`, pipeGeo, matBamboo));
        pipeMesh.position.set(p.x, p.botY, p.z);
        animGroup.add(pipeMesh);
        pipeGeo.dispose();

        const plugGeo = makeLatheProfile([
            [0, -0.009 * S], [p.r * 0.72, -0.009 * S], [p.r * 0.84, -0.002 * S], [p.r * 0.84, 0.006 * S], [0, 0.006 * S]
        ], 10);
        const plugMesh = makeMesh(`flute_plug_${p.i + 1}`, plugGeo, matCork);
        plugMesh.position.set(p.x, p.botY, p.z);
        animGroup.add(plugMesh);
        plugGeo.dispose();
    }

    const buildBracePoints = (yVal, zSign, extraOut) => {
        const pts = [];
        for (let i = 0; i < pipes.length; i++) {
            const p = pipes[i];
            const xPad = i === 0 ? -0.012 * S : (i === pipes.length - 1 ? 0.012 * S : 0);
            pts.push([p.x + xPad, yVal, p.z + zSign * (p.r + extraOut)]);
        }
        return pts;
    };

    const braceSpecs = [
        ['flute_brace_upper_f', L.yUpperBrace, 1],
        ['flute_brace_upper_b', L.yUpperBrace, -1],
        ['flute_brace_lower_f', L.yLowerBrace, 1],
        ['flute_brace_lower_b', L.yLowerBrace, -1]
    ];
    for (const [bName, by, zSgn] of braceSpecs) {
        const bGeo = bakeConvexEdgeHighlight(makeTaperedTube(buildBracePoints(by, zSgn, 0.007 * S), 0.0105 * S, 18, 8, { profile: 'rect', aspect: 1.25, normalHint: [0, 1, 0] }));
        animGroup.add(markNamedPart(makeMesh(bName, bGeo, matBrace)));
        bGeo.dispose();
    }

    const leftP = pipes[0], rightP = pipes[pipes.length - 1];
    const braceMidY = (L.yUpperBrace + L.yLowerBrace) * 0.5;
    const clampH = (L.yUpperBrace - L.yLowerBrace) + 0.032 * S;
    for (const [tag, pEnd, dir] of [['l', leftP, -1], ['r', rightP, 1]]) {
        const clampD = pEnd.r * 2 + 0.036 * S;
        const clampMesh = markNamedPart(makeMesh(`flute_end_clamp_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, clampH, clampD, 0.006 * S, 2, 2.5)), matMetal));
        clampMesh.position.set(pEnd.x + dir * (pEnd.r + 0.008 * S), braceMidY, pEnd.z);
        animGroup.add(clampMesh);
    }

    const studGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (let i = 1; i < pipes.length - 1; i += 2) {
        const p = pipes[i];
        const lashPts = [
            [p.x, L.yUpperBrace + 0.013 * S, p.z + p.r + 0.016 * S],
            [p.x, L.yLowerBrace - 0.013 * S, p.z + p.r + 0.016 * S],
            [p.x, L.yLowerBrace - 0.013 * S, p.z - p.r - 0.016 * S],
            [p.x, L.yUpperBrace + 0.013 * S, p.z - p.r - 0.016 * S]
        ];
        const lashGeo = makeTaperedTube(lashPts, 0.0048 * S, 16, 6, { closed: true, profile: 'strap', normalHint: [1, 0, 0] });
        animGroup.add(makeMesh(`flute_lash_band_${i}`, lashGeo, matLeather));
        lashGeo.dispose();

        for (const zSgn of [1, -1]) {
            const stud = makeMesh(`flute_brace_rivet_${i}_${zSgn > 0 ? 'f' : 'b'}`, studGeo, matMetal);
            stud.position.set(p.x, L.yUpperBrace, p.z + zSgn * (p.r + 0.016 * S));
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    const midP = pipes[Math.floor(pipes.length / 2)];
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rMedallion, 0], [L.rMedallion * 1.04, 0.008 * S], [L.rMedallion * 0.92, 0.013 * S], [0, 0.013 * S]
    ], 16));
    const medFront = markNamedPart(makeMesh('flute_crest_medallion_f', medGeo, matMetal));
    medFront.rotation.x = Math.PI * 0.5;
    medFront.position.set(midP.x, braceMidY, midP.z + midP.r + 0.014 * S);
    animGroup.add(medFront);

    const medBack = makeMesh('flute_crest_medallion_b', medGeo, matMetal);
    medBack.rotation.x = -Math.PI * 0.5;
    medBack.position.set(midP.x, braceMidY, midP.z - midP.r - 0.014 * S);
    animGroup.add(medBack);
    medGeo.dispose();

    const decalD = L.rMedallion * 1.66;
    mountSurfaceDecal('flute_crest_emblem', medFront, matCrestDecal, [decalD, decalD], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [midP.x, L.yLowerBrace - 0.032 * S, midP.z + midP.r + 0.016 * S], {
        role: 'energy_core', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0.0 }
    }));
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.004 * S], [L.rGem * 1.32, -0.004 * S], [L.rGem * 1.38, 0.006 * S], [L.rGem * 1.02, 0.008 * S], [0, 0.004 * S]
    ], 10));
    const bezel = makeMesh('flute_gem_bezel', bezelGeo, matMetal);
    bezel.rotation.x = Math.PI * 0.5;
    bezel.position.set(midP.x, L.yLowerBrace - 0.032 * S, midP.z + midP.r + 0.007 * S);
    animGroup.add(bezel);
    bezelGeo.dispose();

    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0));
    const gemMesh = markNamedPart(makeMesh('flute_harmonic_gem', gemGeo, matGem, false));
    gemMesh.scale.set(0.95, 1.35, 0.72);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    const plinth = markNamedPart(makeMesh('flute_stand_plinth', makeRoundedBox(L.standW, L.standH, L.standD, 0.010 * S, 2, 2.4), matBrace));
    plinth.position.set(0, L.standH * 0.5 + 0.010 * S, L.arcDepth * 0.45);
    const plinthTrim = makeMesh('flute_stand_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.standW - 0.024 * S, 0.008 * S, L.standD - 0.024 * S, 0.004 * S, 1, 2.6)), matMetal);
    plinthTrim.position.set(0, L.standH + 0.014 * S, L.arcDepth * 0.45);
    animGroup.add(plinth, plinthTrim);

    const footGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.017 * S, 0.006 * S], [0.013 * S, 0.016 * S], [0, 0.016 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const ft = makeMesh(`flute_stand_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            ft.position.set(sx * (L.standW * 0.41), 0, L.arcDepth * 0.45 + sz * (L.standD * 0.36));
            animGroup.add(ft);
        }
    }
    footGeo.dispose();

    const supLeft = pipes[1];
    const supRight = pipes[pipes.length - 2];
    const plinthTopY = L.standH + 0.014 * S;
    for (const [sTag, sp] of [['l', supLeft], ['r', supRight]]) {
        const yokeY = sp.botY - 0.010 * S;
        makeStrutBetween(`flute_stand_upright_${sTag}`, [sp.x, plinthTopY - 0.006 * S, sp.z], [sp.x, yokeY + 0.008 * S, sp.z], [0.011 * S, 0.009 * S], matBrace, { parent: animGroup, embed: 0.008 * S });
        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.012 * S], [0.012 * S, 0.016 * S], [0, 0.016 * S]], 12));
        const collar = makeMesh(`flute_stand_collar_${sTag}`, collarGeo, matMetal);
        collar.position.set(sp.x, plinthTopY, sp.z);
        animGroup.add(collar);
        collarGeo.dispose();

        const yokePts = [
            [sp.x - sp.r * 1.45, sp.botY + 0.020 * S, sp.z],
            [sp.x - sp.r * 0.90, yokeY, sp.z],
            [sp.x, yokeY - 0.004 * S, sp.z],
            [sp.x + sp.r * 0.90, yokeY, sp.z],
            [sp.x + sp.r * 1.45, sp.botY + 0.020 * S, sp.z]
        ];
        const yokeGeo = bakeConvexEdgeHighlight(makeTaperedTube(yokePts, 0.0075 * S, 12, 8, { profile: 'round' }));
        animGroup.add(makeMesh(`flute_stand_yoke_${sTag}`, yokeGeo, matMetal));
        yokeGeo.dispose();
    }
    makeStrutBetween('flute_stand_stretcher', [supLeft.x, plinthTopY + 0.036 * S, supLeft.z], [supRight.x, plinthTopY + 0.088 * S, supRight.z], 0.007 * S, matMetal, { parent: animGroup, embed: 0.010 * S });

    if (hasTassel) {
        const ringPos = [leftP.x - leftP.r - 0.022 * S, L.yUpperBrace - 0.008 * S, leftP.z];
        const ringGeo = new THREE.TorusGeometry(0.013 * S, 0.0032 * S, 8, 14);
        const ringMesh = makeMesh('flute_tassel_ring', ringGeo, matMetal);
        ringMesh.position.set(ringPos[0], ringPos[1], ringPos[2]);
        ringMesh.rotation.y = Math.PI * 0.5;
        animGroup.add(ringMesh);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [ringPos[0] - 0.004 * S, ringPos[1] - 0.012 * S, ringPos[2]], {
            role: 'cloth_chain', kind: 'skinned_bone', axes: ['x', 'z'], limitsDeg: { x: [-28, 28], z: [-28, 28] }
        }));
        const cordPts = [
            [0, 0, 0],
            [-0.008 * S, -0.055 * S, 0.004 * S],
            [-0.014 * S, -0.115 * S, 0.002 * S],
            [-0.010 * S, -0.170 * S, -0.002 * S]
        ];
        const tasselRig = makeSkinnedTube('flute_tassel_cord', cordPts, 0.0042 * S, matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, tubularSeg: 12, radialSeg: 8
        });
        const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.006 * S], [0.008 * S, 0.006 * S], [0.013 * S, -0.012 * S], [0.009 * S, -0.015 * S], [0, -0.015 * S]
        ], 10));
        const bellMesh = makeMesh('flute_tassel_bell', bellGeo, matMetal);
        bellMesh.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1], tasselRig.tipLocalPos[2]);
        tasselRig.tipBone.add(bellMesh);
        bellGeo.dispose();

        const tuftGeo = makeLatheProfile([
            [0, -0.010 * S], [0.009 * S, -0.010 * S], [0.016 * S, -0.052 * S], [0.012 * S, -0.068 * S], [0, -0.072 * S]
        ], 12);
        const tuftMesh = makeMesh('flute_tassel_tuft', tuftGeo, matCloth);
        tuftMesh.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1], tasselRig.tipLocalPos[2]);
        tasselRig.tipBone.add(tuftMesh);
        tuftGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.centerY, L.arcDepth * 0.5], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pan_flute_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
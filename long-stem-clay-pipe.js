// Asset: long_stem_clay_pipe | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Archetype: #6 loot_pickup | Rig: handheld_showcase | Style: vinyl_chibi churchwarden clay pipe
// Features: sculpted tilted kaolin bowl + spur + relief flutes + S-curve stem + glowing ember core + walnut cradle stand

export const meta = {
    id: 'long_stem_clay_pipe',
    name: 'Long Stem Clay Pipe',
    pack: 'detective_mystery_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tabletop_prop', 'smoking_pipe'],
    sceneTags: ['pipe', 'clay_pipe', 'churchwarden', 'detective', 'mystery', 'victorian', 'tavern', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        clayFinish: { type: 'select', group: 'style', default: 'ivory_kaolin', options: ['ivory_kaolin', 'aged_terracotta', 'charred_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stemLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.30, max: 0.56, step: 0.02 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ivory Churchwarden', values: { clayFinish: 'ivory_kaolin', accentColor: '', stemLength: 0.42, hasDisplayStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Tavern Clay', values: { clayFinish: 'aged_terracotta', accentColor: '', stemLength: 0.30, hasDisplayStand: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Study Pipe', values: { clayFinish: 'ivory_kaolin', accentColor: '#FF9E2C', stemLength: 0.56, hasDisplayStand: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Smoldering Night Ember', values: { clayFinish: 'charred_ebony', accentColor: '#FF6B2B', stemLength: 0.44, hasDisplayStand: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Terracotta Stem', values: { clayFinish: 'aged_terracotta', accentColor: '', stemLength: 0.48, hasDisplayStand: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['brass_magnifying_glass', 'detective_evidence_tray', 'vintage_pocket_watch', 'wax_sealed_dossier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferPropVfxRoleProfile, mountPivotAtLocal, makeGroup,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const clayFinish = pick(options.clayFinish, ['ivory_kaolin', 'aged_terracotta', 'charred_ebony'], 'ivory_kaolin');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stemLength = clamp(options.stemLength, 0.30, 0.56, 0.42);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ clayFinish, accentColor, stemLength, hasDisplayStand, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const PALETTES = {
        ivory_kaolin: { clay: '#EAE2D3', glaze: '#D8CCB8', brass: '#D4A24C', ember: '#FF6B2B', bit: '#6B3418', wood: '#5A3A22', felt: '#6E2630' },
        aged_terracotta: { clay: '#C27452', glaze: '#A85C3C', brass: '#C89B48', ember: '#FF7A2F', bit: '#3B261C', wood: '#4E311E', felt: '#2E5A44' },
        charred_ebony: { clay: '#464A52', glaze: '#5D636E', brass: '#DEC06A', ember: '#FF5A1F', bit: '#8C431C', wood: '#3A281E', felt: '#5C2232' }
    };
    const pal = PALETTES[clayFinish] || PALETTES.ivory_kaolin;
    const emberHex = resolveHex(accentColor, pal.ember);

    const plinthFootH = 0.014 * S;
    const plinthBodyH = 0.028 * S;
    const plinthStepH = 0.010 * S;
    const plinthTopY = plinthFootH + plinthBodyH + plinthStepH;
    const bowlBaseY = hasDisplayStand ? plinthTopY + 0.032 * S : 0;
    const scaledStemLen = stemLength * S;
    const bowlTiltRad = 0.18;

    const L = strictLayout({
        S,
        stemLen: scaledStemLen,
        bowlX: scaledStemLen * 0.38,
        bowlBaseY,
        spurH: 0.024 * S,
        bowlH: 0.118 * S,
        rBowlBase: 0.028 * S,
        rBowlBelly: 0.048 * S,
        rBowlTop: 0.043 * S,
        rSpur: 0.013 * S,
        rShank: 0.0165 * S,
        rStemMid: 0.0105 * S,
        rStemTip: 0.0082 * S,
        rCrest: 0.021 * S,
        bowlTiltRad,
        emberLocalY: 0.096 * S,
        plinthFootH,
        plinthBodyH,
        plinthStepH,
        plinthTopY,
        plinthW: scaledStemLen * 0.92,
        plinthD: 0.135 * S,
        plaqueW: 0.105 * S,
        plaqueH: 0.020 * S,
        hasDisplayStand
    });

    const matClay = makeMat('mat_clay_body', 'stone_mineral', {
        color: pal.clay, roughness: 0.86, metalness: 0.02, microKind: 'stone', aoMode: 'warm'
    });
    const matGlaze = makeMat('mat_clay_glaze', 'primary_surface', {
        color: pal.glaze, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBit = makeMat('mat_bit_amber', 'secondary_trim', {
        color: pal.bit, roughness: 0.14, metalness: 0.08, clearcoat: 0.75, clearcoatRoughness: 0.12
    });
    const matAsh = makeMat('mat_tobacco_ash', 'stone_mineral', {
        color: '#2B2D32', roughness: 0.92, metalness: 0.0, microKind: 'stone'
    });
    const matEmber = makeMat('mat_ember_core', 'emissive_core', {
        color: emberHex, roughness: 0.30, metalness: 0.02,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.30,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matWood = makeMat('mat_wood_stand', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matFelt = makeMat('mat_felt_pad', 'cloth_accent', {
        color: pal.felt, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });

    const matCrestDecal = makeCanvasDecal('mat_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#C4B69E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6E5A42';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#8A6F4D';
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.62, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#5B4632';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const rad = i % 2 === 0 ? r * 0.44 : r * 0.18;
            const px = cx + Math.cos(a) * rad;
            const py = cy + Math.sin(a) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { size: 256, roughness: 0.68, metalness: 0.06, clipCircle: true });

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#C99842';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5A3E14';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#3B270A';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CHURCHWARDEN · 1887', w * 0.5, h * 0.52, w - 44);
    }, { width: 512, height: 128, roughness: 0.28, metalness: 0.52 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.clayFinish] || PALETTES.ivory_kaolin;
        const emb = rHex(applied.accentColor, p.ember);
        if (matByName.mat_clay_body) matByName.mat_clay_body.color.set(p.clay);
        if (matByName.mat_clay_glaze) matByName.mat_clay_glaze.color.set(p.glaze);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_bit_amber) matByName.mat_bit_amber.color.set(p.bit);
        if (matByName.mat_wood_stand) matByName.mat_wood_stand.color.set(p.wood);
        if (matByName.mat_felt_pad) matByName.mat_felt_pad.color.set(p.felt);
        if (matByName.mat_ember_core) {
            matByName.mat_ember_core.color.set(emb);
            setDayEmissive(matByName.mat_ember_core, emb, 0.30);
            setNightEmissive(matByName.mat_ember_core, emb, 1.55);
        }
    });

    const pipeGroup = makeGroup('pipe_assembly');
    animGroup.add(pipeGroup);

    // 1. Flat-bottomed clay heel / spur directly under bowl
    const spurGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bowlBaseY],
        [L.rSpur * 0.92, L.bowlBaseY],
        [L.rSpur, L.bowlBaseY + 0.005 * S],
        [L.rSpur * 0.78, L.bowlBaseY + L.spurH * 0.65],
        [L.rSpur * 1.15, L.bowlBaseY + L.spurH + 0.012 * S],
        [0, L.bowlBaseY + L.spurH + 0.012 * S]
    ], 12));
    const spurMesh = markNamedPart(makeMesh('pipe_bowl_spur', spurGeo, matClay));
    spurMesh.position.set(L.bowlX, 0, 0);
    pipeGroup.add(spurMesh);
    spurGeo.dispose();

    // 2. Tilted sculpted clay bowl group
    const bowlGroup = makeGroup('pipe_bowl_group');
    bowlGroup.position.set(L.bowlX, L.bowlBaseY + L.spurH, 0);
    bowlGroup.rotation.z = -L.bowlTiltRad;
    pipeGroup.add(bowlGroup);

    const evalBowlOuterR = (y) => {
        const u = clamp(y / L.bowlH, 0, 1, 0.5);
        if (u < 0.45) {
            const k = u / 0.45;
            return L.rBowlBase + (L.rBowlBelly - L.rBowlBase) * Math.sin(k * Math.PI * 0.5);
        }
        const k = (u - 0.45) / 0.55;
        return L.rBowlBelly + (L.rBowlTop - L.rBowlBelly) * (k * k * (3 - 2 * k));
    };

    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.004 * S],
        [L.rBowlBase * 0.86, 0],
        [L.rBowlBelly * 0.88, L.bowlH * 0.22],
        [L.rBowlBelly, L.bowlH * 0.48],
        [L.rBowlBelly * 0.96, L.bowlH * 0.74],
        [L.rBowlTop * 0.96, L.bowlH * 0.90],
        [L.rBowlTop * 1.06, L.bowlH * 0.97],
        [L.rBowlTop * 1.02, L.bowlH],
        [L.rBowlTop * 0.74, L.bowlH],
        [L.rBowlTop * 0.68, L.bowlH * 0.88],
        [L.rBowlBelly * 0.66, L.bowlH * 0.46],
        [L.rBowlBase * 0.48, L.bowlH * 0.22],
        [0, L.bowlH * 0.20]
    ], 20));
    const bowlMesh = markNamedPart(makeMesh('pipe_bowl_body', bowlGeo, matClay));
    bowlGroup.add(bowlMesh);
    bowlGeo.dispose();

    // Brass rim band + 4 chunky rivets
    const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBowlTop * 0.96, L.bowlH * 0.88],
        [L.rBowlTop * 1.11, L.bowlH * 0.90],
        [L.rBowlTop * 1.11, L.bowlH * 0.99],
        [L.rBowlTop * 0.96, L.bowlH * 1.005]
    ], 18));
    bowlGroup.add(markNamedPart(makeMesh('pipe_bowl_rim_brass', rimBandGeo, matBrass)));
    rimBandGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const riv = makeMesh(`pipe_rim_rivet_${i + 1}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(ang) * L.rBowlTop * 1.10, L.bowlH * 0.945, Math.sin(ang) * L.rBowlTop * 1.10);
        bowlGroup.add(riv);
    }
    rivetGeo.dispose();

    // 6 sculpted vertical clay relief flutes on lower bowl (avoiding +/-Z crest & -X shank)
    const fluteAngles = [0.58, 1.05, 2.09, 2.56, -0.58, -1.05, -2.09, -2.56];
    for (let i = 0; i < fluteAngles.length; i++) {
        const a = fluteAngles[i];
        const ca = Math.cos(a), sa = Math.sin(a);
        const fPts = [];
        for (let k = 0; k <= 5; k++) {
            const fy = L.bowlH * (0.14 + (k / 5) * 0.62);
            const fr = evalBowlOuterR(fy) + 0.0012 * S;
            fPts.push([ca * fr, fy, sa * fr]);
        }
        const fGeo = makeTaperedTube(fPts, [0.0028 * S, 0.0046 * S, 0.0048 * S, 0.0040 * S, 0.0024 * S], 8, 6, { profile: 'd_trim' });
        bowlGroup.add(makeMesh(`pipe_bowl_flute_${i + 1}`, fGeo, matGlaze));
        fGeo.dispose();
    }

    // Front (+Z) relief medallion boss + circular crest decal
    const crestBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.006 * S],
        [L.rCrest * 1.05, -0.006 * S],
        [L.rCrest * 1.08, 0.003 * S],
        [L.rCrest * 0.92, 0.007 * S],
        [0, 0.007 * S]
    ], 16));
    crestBossGeo.rotateX(Math.PI * 0.5);
    const crestBoss = markNamedPart(makeMesh('pipe_bowl_crest_frame', crestBossGeo, matGlaze));
    crestBoss.position.set(0, L.bowlH * 0.52, evalBowlOuterR(L.bowlH * 0.52) - 0.002 * S);
    bowlGroup.add(crestBoss);
    crestBossGeo.dispose();

    mountSurfaceDecal('pipe_bowl_crest_decal', crestBoss, matCrestDecal, [L.rCrest * 1.66, L.rCrest * 1.66], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0035 * S, parent: bowlGroup
    });

    // Back (-Z) maker's stamp seal boss for back_34 visual richness
    const backSealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.005 * S],
        [L.rCrest * 0.72, -0.005 * S],
        [L.rCrest * 0.66, 0.005 * S],
        [0, 0.005 * S]
    ], 14));
    backSealGeo.rotateX(-Math.PI * 0.5);
    const backSeal = makeMesh('pipe_bowl_back_stamp', backSealGeo, matGlaze);
    backSeal.position.set(0, L.bowlH * 0.50, -(evalBowlOuterR(L.bowlH * 0.50) - 0.002 * S));
    bowlGroup.add(backSeal);
    backSealGeo.dispose();

    // Inner charred tobacco ash bed
    const ashGeo = makeSmoothBlob(L.rBowlTop * 0.64, {
        wSeg: 12, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 19
    });
    const ashMesh = markNamedPart(makeMesh('pipe_ash_bed', ashGeo, matAsh));
    ashMesh.position.set(0, L.bowlH * 0.74, 0);
    bowlGroup.add(ashMesh);
    ashGeo.dispose();

    // 3. Energy Core Pivot (Smoldering Ember Coals inside Bowl)
    const emberWorldX = L.bowlX + Math.sin(L.bowlTiltRad) * L.emberLocalY;
    const emberWorldY = L.bowlBaseY + L.spurH + Math.cos(L.bowlTiltRad) * L.emberLocalY;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [emberWorldX, emberWorldY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    });

    const emberCoreGeo = makeSmoothBlob(L.rBowlTop * 0.34, {
        wSeg: 10, hSeg: 8, amp: 0.22, freq: 4.2, scaleX: 1.0, scaleY: 0.48, scaleZ: 1.0, seed: 42
    });
    corePivot.add(markNamedPart(makeMesh('pipe_ember_core', emberCoreGeo, matEmber, false)));
    emberCoreGeo.dispose();

    const coalGeo = makeFaceted(makeSmoothBlob(0.0085 * S, { wSeg: 6, hSeg: 5, amp: 0.20, freq: 3.0, seed: 7 }));
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI * 0.5) + 0.35;
        const cr = L.rBowlTop * (0.28 + rand() * 0.14);
        const coal = makeMesh(`pipe_ember_coal_${i + 1}`, coalGeo, matEmber, false);
        coal.position.set(Math.cos(a) * cr, (rand() - 0.3) * 0.004 * S, Math.sin(a) * cr);
        coal.rotation.set(rand() * 1.4, rand() * 2.2, rand() * 1.4);
        coal.scale.setScalar(0.75 + rand() * 0.45);
        corePivot.add(coal);
    }
    coalGeo.dispose();

    // 4. Sweeping Churchwarden S-Curve Clay Stem
    const pStem0 = [L.bowlX - L.rBowlBase * 0.45, L.bowlBaseY + L.spurH + L.bowlH * 0.22, 0];
    const pStem1 = [L.bowlX - L.stemLen * 0.26, L.bowlBaseY + L.spurH * 0.85 + 0.008 * S, 0];
    const pStem2 = [L.bowlX - L.stemLen * 0.58, L.bowlBaseY + L.rStemMid + 0.001 * S, 0];
    const pStem3 = [L.bowlX - L.stemLen * 0.83, L.bowlBaseY + L.spurH + 0.012 * S, 0];
    const pStem4 = [L.bowlX - L.stemLen * 0.92, L.bowlBaseY + L.spurH + 0.022 * S, 0];
    const stemPts = [pStem0, pStem1, pStem2, pStem3, pStem4];
    const stemRadii = [L.rShank, L.rShank * 0.78, L.rStemMid, L.rStemTip * 1.06, L.rStemTip];

    const stemGeo = makeTaperedTube(stemPts, stemRadii, 24, 12, { profile: 'round' });
    pipeGroup.add(markNamedPart(makeMesh('pipe_long_stem', stemGeo, matClay)));
    stemGeo.dispose();

    const stemCurve = new THREE.CatmullRomCurve3(stemPts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
    const upVec = new THREE.Vector3(0, 1, 0);

    // Chunky fluted brass shank ferrule near bowl junction
    const ferPt = stemCurve.getPoint(0.14);
    const ferTan = stemCurve.getTangent(0.14).normalize();
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rShank * 0.82, -0.018 * S],
        [L.rShank * 1.18, -0.015 * S],
        [L.rShank * 1.12, -0.008 * S],
        [L.rShank * 1.24, 0],
        [L.rShank * 1.10, 0.008 * S],
        [L.rShank * 1.16, 0.015 * S],
        [L.rShank * 0.78, 0.018 * S]
    ], 16));
    const ferruleMesh = markNamedPart(makeMesh('pipe_ferrule_brass', ferruleGeo, matBrass));
    ferruleMesh.position.copy(ferPt);
    ferruleMesh.quaternion.setFromUnitVectors(upVec, ferTan);
    pipeGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    // 3 decorative molded clay bands along stem
    for (const [bi, uVal, radScale] of [[1, 0.34, 1.32], [2, 0.62, 1.30], [3, 0.86, 1.28]]) {
        const pt = stemCurve.getPoint(uVal);
        const tan = stemCurve.getTangent(uVal).normalize();
        const rBase = L.rStemMid * (1.15 - uVal * 0.25);
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rBase * 0.90, -0.007 * S],
            [rBase * radScale, -0.0035 * S],
            [rBase * radScale, 0.0035 * S],
            [rBase * 0.90, 0.007 * S]
        ], 12));
        const bandMesh = makeMesh(`pipe_stem_band_${bi}`, bandGeo, bi === 2 ? matBrass : matGlaze);
        bandMesh.position.copy(pt);
        bandMesh.quaternion.setFromUnitVectors(upVec, tan);
        pipeGroup.add(bandMesh);
        bandGeo.dispose();
    }

    // 5. Glossy Amber / Bakelite Mouthpiece Bit + Lip Button
    const tipPt = stemCurve.getPoint(0.98);
    const tipTan = stemCurve.getTangent(0.98).normalize();
    const bitEndX = tipPt.x + tipTan.x * 0.048 * S;
    const bitEndY = tipPt.y + tipTan.y * 0.048 * S;
    const bitPts = [
        [tipPt.x - tipTan.x * 0.008 * S, tipPt.y - tipTan.y * 0.008 * S, 0],
        [tipPt.x + tipTan.x * 0.022 * S, tipPt.y + tipTan.y * 0.022 * S, 0],
        [bitEndX, bitEndY, 0]
    ];
    const bitGeo = makeTaperedTube(bitPts, [L.rStemTip * 1.06, L.rStemTip * 0.88, L.rStemTip * 0.68], 10, 10, {
        profile: 'ribbon', aspect: 0.62, normalHint: [0, 1, 0]
    });
    pipeGroup.add(markNamedPart(makeMesh('pipe_mouthpiece_bit', bitGeo, matBit)));
    bitGeo.dispose();

    const lipBtnGeo = makeRoundedBox(0.011 * S, 0.011 * S, 0.019 * S, 0.004 * S, 2, 2.4);
    const lipBtn = markNamedPart(makeMesh('pipe_mouthpiece_lip', lipBtnGeo, matBit));
    lipBtn.position.set(bitEndX, bitEndY, 0);
    lipBtn.quaternion.setFromUnitVectors(new THREE.Vector3(-1, 0, 0), tipTan);
    pipeGroup.add(lipBtn);
    lipBtnGeo.dispose();

    // 6. Optional Tabletop Walnut & Brass Display Stand + Perforated Bowl Wind-Cap
    if (L.hasDisplayStand) {
        const standGroup = makeGroup('pipe_display_stand');
        animGroup.add(standGroup);

        // Stepped walnut plinth
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthBodyH, L.plinthD, 0.007 * S, 2, 2.35));
        const plinthMesh = markNamedPart(makeMesh('stand_base_plinth', plinthGeo, matWood));
        plinthMesh.position.set(0, L.plinthFootH + L.plinthBodyH * 0.5, 0);
        standGroup.add(plinthMesh);
        plinthGeo.dispose();

        const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.024 * S, L.plinthStepH, L.plinthD - 0.024 * S, 0.004 * S, 2, 2.35));
        const stepMesh = makeMesh('stand_base_step', stepGeo, matWood);
        stepMesh.position.set(0, L.plinthFootH + L.plinthBodyH + L.plinthStepH * 0.5 - 0.001 * S, 0);
        standGroup.add(stepMesh);
        stepGeo.dispose();

        // Recessed burgundy velvet deck inlay
        const feltGeo = makeRoundedBox(L.plinthW - 0.048 * S, 0.006 * S, L.plinthD - 0.048 * S, 0.0025 * S, 1, 2.4);
        const feltMesh = markNamedPart(makeMesh('stand_velvet_inlay', feltGeo, matFelt));
        feltMesh.position.set(0, L.plinthTopY + 0.002 * S, 0);
        standGroup.add(feltMesh);
        feltGeo.dispose();

        // 4 turned brass bun feet seated flush on y = 0
        const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.011 * S, 0],
            [0.015 * S, L.plinthFootH * 0.45],
            [0.012 * S, L.plinthFootH + 0.006 * S],
            [0, L.plinthFootH + 0.006 * S]
        ], 12));
        const fx = L.plinthW * 0.5 - 0.028 * S;
        const fz = L.plinthD * 0.5 - 0.026 * S;
        let fi = 1;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`stand_foot_${fi++}`, footGeo, matBrass);
                foot.position.set(sx * fx, 0, sz * fz);
                standGroup.add(foot);
            }
        }
        footGeo.dispose();

        // Front bowl cradle pedestal & curved velvet saddle
        const cradleH = L.bowlBaseY - L.plinthTopY + 0.018 * S;
        const cradleColGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.026 * S, 0],
            [0.020 * S, cradleH * 0.35],
            [0.024 * S, cradleH * 0.72],
            [0.032 * S, cradleH],
            [0.018 * S, cradleH],
            [0.014 * S, cradleH - 0.014 * S],
            [0, cradleH - 0.014 * S]
        ], 16));
        const cradleCol = markNamedPart(makeMesh('stand_bowl_cradle', cradleColGeo, matWood));
        cradleCol.position.set(L.bowlX, L.plinthTopY - 0.004 * S, 0);
        standGroup.add(cradleCol);
        cradleColGeo.dispose();

        const cradleRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.019 * S, 0],
            [0.028 * S, 0],
            [0.028 * S, 0.007 * S],
            [0.019 * S, 0.007 * S]
        ], 14));
        const cradleRing = makeMesh('stand_cradle_brass_ring', cradleRingGeo, matBrass);
        cradleRing.position.set(L.bowlX, L.plinthTopY + cradleH * 0.32, 0);
        standGroup.add(cradleRing);
        cradleRingGeo.dispose();

        // Rear stem rest Y-fork cradling stem at pStem2
        const forkX = pStem2[0];
        const forkStemY = pStem2[1] - L.rStemMid;
        const forkPostH = Math.max(0.018 * S, forkStemY - L.plinthTopY + 0.008 * S);
        const forkPostGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.018 * S, 0],
            [0.012 * S, forkPostH * 0.50],
            [0.014 * S, forkPostH],
            [0, forkPostH]
        ], 12));
        const forkPost = markNamedPart(makeMesh('stand_stem_fork_post', forkPostGeo, matWood));
        forkPost.position.set(forkX, L.plinthTopY - 0.004 * S, 0);
        standGroup.add(forkPost);
        forkPostGeo.dispose();

        const forkArcPts = [];
        for (let k = 0; k <= 8; k++) {
            const a = -Math.PI * 0.78 + (k / 8) * Math.PI * 0.56;
            forkArcPts.push([forkX, pStem2[1] + Math.sin(a) * (L.rStemMid + 0.004 * S), Math.cos(a) * (L.rStemMid + 0.008 * S)]);
        }
        const forkArcGeo = makeTaperedTube(forkArcPts, 0.0052 * S, 10, 6, { profile: 'round' });
        standGroup.add(markNamedPart(makeMesh('stand_stem_fork_cradle', forkArcGeo, matBrass)));
        forkArcGeo.dispose();

        // Engraved brass nameplate on +Z front of plinth
        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.007 * S, 0.002 * S, 2, 2.4));
        const plaqueMesh = markNamedPart(makeMesh('stand_nameplate_frame', plaqueGeo, matBrass));
        plaqueMesh.position.set(0, L.plinthFootH + L.plinthBodyH * 0.50, L.plinthD * 0.5 + 0.002 * S);
        standGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        mountSurfaceDecal('stand_nameplate_decal', plaqueMesh, matPlaqueDecal, [L.plaqueW * 0.90, L.plaqueH * 0.80], {
            face: '+z', surfaceOffset: 0.0035 * S, parent: standGroup
        });

        // Victorian brass wind-cap ring + side hinge knuckle on bowl rim
        const windCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBowlTop * 0.78, L.bowlH * 0.99],
            [L.rBowlTop * 1.12, L.bowlH * 0.99],
            [L.rBowlTop * 1.06, L.bowlH + 0.014 * S],
            [L.rBowlTop * 0.76, L.bowlH + 0.014 * S]
        ], 18));
        bowlGroup.add(markNamedPart(makeMesh('pipe_windcap_crown', windCapGeo, matBrass)));
        windCapGeo.dispose();

        const hingeGeo = makeRoundedBox(0.012 * S, 0.016 * S, 0.012 * S, 0.003 * S, 2, 2.3);
        const hingeMesh = makeMesh('pipe_windcap_hinge', hingeGeo, matBrass);
        hingeMesh.position.set(-L.rBowlTop * 1.10, L.bowlH * 0.97, 0);
        bowlGroup.add(hingeMesh);
        hingeGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bowlBaseY + L.bowlH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('vfx_smoke', animGroup, [emberWorldX, emberWorldY + 0.025 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_pipe_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
// Asset: pyromancer_serpent | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-Chibi Pyromancer Serpent Companion (aquatic_flyer sinuous rig, 3 crest variants, arcane harness & ember core)
export const meta = {
    id: 'pyromancer_serpent',
    name: 'Pyromancer Serpent',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floating_companion', 'pyromancy_breath', 'arcane_brazier'],
    sceneTags: ['serpent', 'pyromancer', 'fire', 'magic', 'dragon', 'companion', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_ember', options: ['crimson_ember', 'obsidian_magma', 'solar_azure'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.32, min: 1.12, max: 1.56, step: 0.11 },
        finSpan: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.055 },
        crestStyle: { type: 'select', group: 'structure', default: 'ember_crown', options: ['ember_crown', 'twin_horns', 'hood_frill'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pyromancer Wyrm', values: { colorway: 'crimson_ember', accentColor: '', bodyLength: 1.32, finSpan: 0.44, crestStyle: 'ember_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ember Hatchling', values: { colorway: 'solar_azure', accentColor: '', bodyLength: 1.12, finSpan: 0.34, crestStyle: 'twin_horns', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Magma Serpent', values: { colorway: 'obsidian_magma', accentColor: '', bodyLength: 1.56, finSpan: 0.56, crestStyle: 'hood_frill', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Inferno Awakening', values: { colorway: 'obsidian_magma', accentColor: '#FF9E2C', bodyLength: 1.34, finSpan: 0.46, crestStyle: 'ember_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cobra Flameweaver', values: { colorway: 'crimson_ember', accentColor: '#00E5FF', bodyLength: 1.44, finSpan: 0.50, crestStyle: 'hood_frill', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pyromancer_brazier_staff', 'ember_spell_tome', 'volcanic_rune_altar', 'phoenix_feather_wings'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureFin, buildCreatureTail,
        makeTaperedTube, makeCurvedPatch, makeLatheProfile, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_ember', 'obsidian_magma', 'solar_azure'], 'crimson_ember');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.12, 1.56, 1.32);
    const finSpan = clamp(options.finSpan, 0.34, 0.56, 0.44);
    const crestStyle = pick(options.crestStyle, ['ember_crown', 'twin_horns', 'hood_frill'], 'ember_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, finSpan, crestStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_ember: { scales: '#9E2A2B', belly: '#E8C698', frill: '#591622', horn: '#362B30', brass: '#D4A24C', glow: '#FF9E2C' },
        obsidian_magma: { scales: '#2D303A', belly: '#7A6860', frill: '#4D232A', horn: '#1F1E26', brass: '#C9923E', glow: '#FF542E' },
        solar_azure: { scales: '#214E6E', belly: '#DFD2B8', frill: '#1C304A', horn: '#2A3342', brass: '#D9AE5B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_ember;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.21 * S,
        chestRy: 0.24 * S,
        headLen: 0.42 * S,
        craniumW: 0.27 * S,
        craniumH: 0.23 * S,
        neckH: 0.23 * S,
        neckFwd: 0.19 * S,
        finSpan: finSpan * S,
        tailLen: 0.82 * S,
        rMedallion: 0.068 * S,
        rRivet: 0.012 * S,
        rScroll: 0.032 * S,
        rCenser: 0.044 * S,
        rGem: 0.036 * S
    });

    const matScales = makeMat('mat_serpent_scales', 'organic_skin', { color: pal.scales, roughness: 0.42, metalness: 0.06, microKind: 'scales' });
    const matBelly = makeMat('mat_serpent_belly', 'organic_skin', { color: pal.belly, roughness: 0.54, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matFrill = makeMat('mat_serpent_frill', 'cloth_accent', { color: pal.frill, roughness: 0.72, metalness: 0.04, microKind: 'cloth_fold' });
    const matHorn = makeMat('mat_pyro_horn', 'secondary_trim', { color: pal.horn, roughness: 0.66, metalness: 0.05, microKind: 'horn_bone' });
    const matBrass = makeMat('mat_pyro_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matLeather = makeMat('mat_pyro_leather', 'wood_natural', { color: '#5A3A22', roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matEmber = makeMat('mat_pyro_ember', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_pyro_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.42;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#24181A';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 1.06, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.72);
        ctx.lineTo(cx + r * 0.48, cy + r * 0.26);
        ctx.lineTo(cx, cy + r * 0.62);
        ctx.lineTo(cx - r * 0.48, cy + r * 0.26);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx, cy + r * 0.06, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_ember;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_serpent_scales) matByName.mat_serpent_scales.color.set(p.scales);
        if (matByName.mat_serpent_belly) matByName.mat_serpent_belly.color.set(p.belly);
        if (matByName.mat_serpent_frill) matByName.mat_serpent_frill.color.set(p.frill);
        if (matByName.mat_pyro_horn) matByName.mat_pyro_horn.color.set(p.horn);
        if (matByName.mat_pyro_brass) matByName.mat_pyro_brass.color.set(p.brass);
        if (matByName.mat_pyro_ember) {
            matByName.mat_pyro_ember.color.set(g);
            setDayEmissive(matByName.mat_pyro_ember, g, 0.55);
            setNightEmissive(matByName.mat_pyro_ember, g, 1.75);
        }
        if (matByName.mat_pyro_rune_decal) {
            setDayEmissive(matByName.mat_pyro_rune_decal, g, 0.45);
            setNightEmissive(matByName.mat_pyro_rune_decal, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-38, 38], z: [-24, 24] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.76, 0.58, 0.04 * S, {
        dorsalRidge: 0.14, sternalKeel: 0.12, bellyFlat: 0.10
    });
    const torsoMesh = markNamedPart(makeMesh('serpent_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 20, radialSeg: 18 }), matScales));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.55);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.52);

    for (let i = 0; i < 5; i++) {
        const zP = L.halfL * (0.48 - i * 0.24);
        const sl = torsoSpec.evalAtZ(zP);
        const plateGeo = makeCurvedPatch(sl.rx * 1.24, L.len * 0.135, 0.010 * S, 1 / (sl.rx * 1.02), 0, { segX: 8, segY: 4, oval: 0.80 });
        const plate = makeMesh(`serpent_belly_plate_${i}`, plateGeo, matBelly);
        plate.rotation.x = Math.PI * 0.5;
        plate.position.set(0, sl.botY + 0.004 * S, zP);
        bodyPivot.add(plate);
        plateGeo.dispose();
    }

    for (let i = 0; i < 5; i++) {
        const zSp = L.halfL * (0.44 - i * 0.22);
        const topPt = torsoSpec.evalSurfaceAt(zSp, 0, -0.010 * S);
        const k = 1.0 - i * 0.11;
        const spinePts = [[-0.032 * S * k, 0], [0.022 * S * k, 0], [0.006 * S * k, 0.072 * S * k], [-0.046 * S * k, 0.095 * S * k]];
        const spineGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(spinePts, 0.020 * S * k, 0.004 * S, { axis: 'x', bevelSegments: 1 })));
        const spine = makeMesh(`serpent_dorsal_spine_${i}`, spineGeo, i % 2 === 0 ? matHorn : matBrass);
        spine.position.set(topPt[0], topPt[1], topPt[2]);
        spine.rotation.z = (rand() - 0.5) * 0.05;
        bodyPivot.add(spine);
        spineGeo.dispose();
    }

    buildCreatureFin('serpent_dorsal_fin', torsoSpec, matFrill, {
        scale: S, placement: 'dorsal', zStart: 0.24 * S, zEnd: -0.34 * S,
        finSpan: L.finSpan * 0.58, sweepBack: 0.24 * S, rayMat: matEmber, parent: bodyPivot
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.34, sgn * (105 * Math.PI / 180), -0.018 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-30, 30], z: [-28, 28] }
        }));
        buildCreatureFin(`serpent_pectoral_${side}`, null, matFrill, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.13 * S, zEnd: -0.13 * S,
            finSpan: L.finSpan, sweepBack: 0.22 * S, rayMat: matBrass, parent: finPivot
        });
    }

    const collarZ = L.halfL * 0.56;
    const collarPts = [];
    for (let i = 0; i < 16; i++) {
        const ang = (i / 16) * Math.PI * 2;
        collarPts.push(torsoSpec.evalSurfaceAt(collarZ, ang, 0.005 * S));
    }
    const collarGeo = makeTaperedTube(collarPts, 0.016 * S, 20, 8, { closed: true, profile: 'd_trim' });
    bodyPivot.add(markNamedPart(makeMesh('pyro_collar_band', collarGeo, matBrass)));
    collarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const rPt = torsoSpec.evalSurfaceAt(collarZ, ang, 0.012 * S);
        const rivet = makeMesh(`pyro_collar_rivet_${i}`, rivetGeo, matBrass);
        rivet.position.set(rPt[0], rPt[1], rPt[2]);
        bodyPivot.add(rivet);
    }
    rivetGeo.dispose();

    const medPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        medPts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
    }
    const medGeo = makeBeveledExtrude(medPts, 0.022 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 });
    const medMesh = markNamedPart(makeMesh('pyro_chest_medallion', medGeo, matBrass));
    const medPos = torsoSpec.evalSurfaceAt(L.halfL * 0.62, Math.PI, 0.008 * S);
    medMesh.position.set(medPos[0], medPos[1] + 0.014 * S, medPos[2] + 0.020 * S);
    bodyPivot.add(medMesh);
    medGeo.dispose();
    mountSurfaceDecal('pyro_medallion_sigil', medMesh, matRuneDecal, [L.rMedallion * 1.48, L.rMedallion * 1.48], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const conduitPts = [
        torsoSpec.evalSurfaceAt(L.halfL * 0.54, 0, 0.004 * S),
        torsoSpec.evalSurfaceAt(L.halfL * 0.34, 0, 0.005 * S),
        torsoSpec.evalSurfaceAt(L.halfL * 0.12, 0, 0.004 * S)
    ];
    const conduitGeo = makeTaperedTube(conduitPts, [0.014 * S, 0.011 * S, 0.009 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
    bodyPivot.add(makeMesh('pyro_dorsal_conduit', conduitGeo, matBrass));
    conduitGeo.dispose();

    const scrollFrame = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.14, 1.18, 0.012 * S);
    const scrollLen = 0.24 * S;
    const scrollGeo = makeLatheProfile([
        [0, -scrollLen * 0.5], [L.rScroll, -scrollLen * 0.5], [L.rScroll * 0.94, 0], [L.rScroll, scrollLen * 0.5], [0, scrollLen * 0.5]
    ], 12);
    const scrollBody = markNamedPart(makeMesh('pyro_scroll_tube', scrollGeo, matBelly));
    scrollBody.position.set(scrollFrame.pos[0], scrollFrame.pos[1], scrollFrame.pos[2]);
    scrollBody.rotation.set(Math.PI * 0.5 + 0.08, -0.14, 0.22);
    bodyPivot.add(scrollBody);
    scrollGeo.dispose();

    const capGeo = makeLatheProfile([[0, -0.018 * S], [L.rScroll * 1.18, -0.018 * S], [L.rScroll * 1.18, 0.018 * S], [0, 0.018 * S]], 10);
    for (const [idx, sgn] of [-1, 1].entries()) {
        const cap = makeMesh(`pyro_scroll_cap_${idx}`, capGeo, matBrass);
        cap.position.set(0, sgn * (scrollLen * 0.48), 0);
        scrollBody.add(cap);
    }
    capGeo.dispose();

    const strapAnchorA = torsoSpec.evalSurfaceAt(L.halfL * 0.22, 0.72, -0.006 * S);
    const strapAnchorB = torsoSpec.evalSurfaceAt(L.halfL * 0.06, 1.56, -0.006 * S);
    bodyPivot.add(makeStrutBetween('pyro_scroll_strap_a', strapAnchorA, scrollFrame.pos, [0.010 * S, 0.010 * S], matLeather, { embed: 0.012 * S }));
    bodyPivot.add(makeStrutBetween('pyro_scroll_strap_b', strapAnchorB, scrollFrame.pos, [0.010 * S, 0.010 * S], matLeather, { embed: 0.012 * S }));

    const censerAnchor = torsoSpec.evalSurfaceAt(L.halfL * 0.24, -1.12, -0.012 * S);
    const censerPos = torsoSpec.evalSurfaceAt(L.halfL * 0.22, -1.16, 0.046 * S);
    bodyPivot.add(makeStrutBetween('pyro_censer_bracket', censerAnchor, censerPos, [0.013 * S, 0.011 * S], matBrass, { embed: 0.014 * S }));
    const censerGeo = makeLatheProfile([
        [0, -0.056 * S], [L.rCenser * 0.65, -0.044 * S], [L.rCenser, 0], [L.rCenser * 0.72, 0.042 * S], [0, 0.056 * S]
    ], 10);
    const censerMesh = markNamedPart(makeMesh('pyro_ember_censer', censerGeo, matBrass));
    censerMesh.position.set(censerPos[0], censerPos[1], censerPos[2]);
    bodyPivot.add(censerMesh);
    censerGeo.dispose();
    const censerGem = makeMesh('pyro_censer_ember', makeFaceted(new THREE.OctahedronGeometry(L.rCenser * 0.62, 0)), matEmber, false);
    censerGem.position.set(censerPos[0] - 0.018 * S, censerPos[1], censerPos[2]);
    bodyPivot.add(censerGem);

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matScales, {
        scale: S, zNeck: L.halfL * 0.80, neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.56, rMid: 0.105 * S, rTip: 0.088 * S,
        craniumW: L.craniumW, craniumH: L.craniumH,
        boneCount: 3, name: 'serpent_neck', pivotName: 'neck_pivot', bonePrefix: 'neck'
    });
    markNamedPart(neckRes.neckPivot);
    for (const b of neckRes.bones) {
        registerJoint(b, { role: 'neck_flex', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-20, 20], y: [-28, 28], z: [-14, 14] } });
    }

    for (let i = 0; i < 3; i++) {
        const u = 0.25 + i * 0.25;
        const surf = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.002 * S);
        const scuteGeo = makeCurvedPatch(surf.radius * 1.32, 0.068 * S, 0.008 * S, 1 / (surf.radius * 1.15), 0, { segX: 6, segY: 3, oval: 0.78 });
        const scute = makeMesh(`serpent_throat_scute_${i}`, scuteGeo, matBelly);
        scute.position.set(surf.localPos[0], surf.localPos[1], surf.localPos[2]);
        scute.rotation.x = surf.rotX;
        surf.bone.add(scute);
        scuteGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, neckRes.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));
    const headSpec = {
        headProfile: 'draconic', headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: 0.19 * S, snoutH: 0.14 * S, snoutDrop: 0.024 * S, browRidge: 0.18
    };
    const headMesh = markNamedPart(makeMesh('serpent_head', makeCreatureHeadLoft(headSpec), matScales));
    headPivot.add(headMesh);
    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matScales, trim: matBrass, horn: matHorn, teeth: matBelly
    }, { archetypeRole: 'draconic', irisColor: glowHex, pupilShape: 'slit', fangPairs: 2 });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bStart = evalCreatureHeadPoint(headSpec, 0.78, sgn * 72, -0.025 * S);
        const barbelGeo = makeTaperedTube([
            bStart,
            [bStart[0] + sgn * 0.08 * S, bStart[1] - 0.015 * S, bStart[2] + 0.03 * S],
            [bStart[0] + sgn * 0.16 * S, bStart[1] - 0.045 * S, bStart[2] - 0.06 * S],
            [bStart[0] + sgn * 0.20 * S, bStart[1] - 0.025 * S, bStart[2] - 0.18 * S]
        ], [0.012 * S, 0.009 * S, 0.006 * S, 0.003 * S], 12, 6);
        headPivot.add(makeMesh(`serpent_barbel_${side}`, barbelGeo, matBrass));
        barbelGeo.dispose();
    }

    const coreAnchor = evalCreatureHeadPoint(headSpec, 0.42, 0, 0.022 * S);
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', headPivot, [coreAnchor[0], coreAnchor[1] + 0.016 * S, coreAnchor[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.2 }
    }));
    const coreGem = makeMesh('pyro_brow_ember_core', makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matEmber, false);
    coreGem.scale.set(0.85, 1.35, 0.72);
    corePivot.add(coreGem);

    if (crestStyle === 'ember_crown') {
        const bandPts = [];
        for (let i = 0; i <= 8; i++) {
            const deg = -68 + i * 17;
            bandPts.push(evalCreatureHeadPoint(headSpec, 0.36, deg, 0.006 * S));
        }
        const crownBandGeo = makeTaperedTube(bandPts, 0.013 * S, 14, 6, { profile: 'd_trim' });
        headPivot.add(markNamedPart(makeMesh('pyro_crown_circlet', crownBandGeo, matBrass)));
        crownBandGeo.dispose();
        for (const [idx, deg] of [-44, 0, 44].entries()) {
            const base = evalCreatureHeadPoint(headSpec, 0.32, deg, -0.014 * S);
            const hScale = deg === 0 ? 1.28 : 0.94;
            const sgn = deg === 0 ? 0 : Math.sign(deg);
            const spGeo = makeTaperedTube([
                base,
                [base[0] + sgn * 0.045 * S, base[1] + 0.085 * S * hScale, base[2] - 0.05 * S],
                [base[0] + sgn * 0.075 * S, base[1] + 0.145 * S * hScale, base[2] - 0.14 * S]
            ], [0.022 * S, 0.014 * S, 0.004 * S], 10, 6);
            headPivot.add(makeMesh(`pyro_crown_spike_${idx}`, spGeo, idx === 1 ? matBrass : matHorn));
            spGeo.dispose();
        }
    } else if (crestStyle === 'twin_horns') {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hBase = evalCreatureHeadPoint(headSpec, 0.28, sgn * 42, -0.018 * S);
            const hornGeo = makeTaperedTube([
                hBase,
                [hBase[0] + sgn * 0.065 * S, hBase[1] + 0.085 * S, hBase[2] - 0.07 * S],
                [hBase[0] + sgn * 0.115 * S, hBase[1] + 0.145 * S, hBase[2] - 0.19 * S],
                [hBase[0] + sgn * 0.085 * S, hBase[1] + 0.205 * S, hBase[2] - 0.27 * S]
            ], [0.028 * S, 0.020 * S, 0.012 * S, 0.004 * S], 12, 8);
            headPivot.add(markNamedPart(makeMesh(`pyro_horn_${side}`, hornGeo, matHorn)));
            hornGeo.dispose();
            const ringPts = [];
            for (let k = 0; k < 10; k++) {
                const a = (k / 10) * Math.PI * 2;
                ringPts.push([
                    hBase[0] + sgn * 0.048 * S + Math.cos(a) * 0.024 * S,
                    hBase[1] + 0.062 * S + Math.sin(a) * 0.024 * S,
                    hBase[2] - 0.052 * S
                ]);
            }
            const ringGeo = makeTaperedTube(ringPts, 0.007 * S, 10, 6, { closed: true });
            headPivot.add(makeMesh(`pyro_horn_ring_${side}`, ringGeo, matBrass));
            ringGeo.dispose();
        }
    } else {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const fRoot = evalCreatureHeadPoint(headSpec, 0.20, sgn * 84, -0.016 * S);
            const hoodGeo = makeCurvedPatch(0.18 * S, 0.22 * S, 0.012 * S, sgn * 2.2, 1.1, { segX: 6, segY: 6, oval: 0.72 });
            const hood = markNamedPart(makeMesh(`pyro_hood_vane_${side}`, hoodGeo, matFrill));
            hood.position.set(fRoot[0] + sgn * 0.072 * S, fRoot[1] + 0.015 * S, fRoot[2] - 0.045 * S);
            hood.rotation.set(-0.18, sgn * 0.36, -sgn * 0.22);
            headPivot.add(hood);
            hoodGeo.dispose();
            for (let r = 0; r < 2; r++) {
                const yOff = (r === 0 ? 0.045 : -0.035) * S;
                const ribGeo = makeTaperedTube([
                    [fRoot[0], fRoot[1] + yOff * 0.4, fRoot[2]],
                    [fRoot[0] + sgn * 0.10 * S, fRoot[1] + yOff + 0.02 * S, fRoot[2] - 0.05 * S],
                    [fRoot[0] + sgn * 0.16 * S, fRoot[1] + yOff * 1.4, fRoot[2] - 0.11 * S]
                ], [0.012 * S, 0.009 * S, 0.004 * S], 8, 6);
                headPivot.add(makeMesh(`pyro_hood_rib_${side}_${r}`, ribGeo, matBrass));
                ribGeo.dispose();
            }
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matScales, {
        scale: S, style: 'ribbon_vertical', name: 'serpent_tail',
        length: L.tailLen, rMid: 0.082 * S, rTip: 0.030 * S, boneCount: 4, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'x'], limitsDeg: { y: [-38, 38], x: [-18, 18] } });
    }

    const tailCuffGeo = makeLatheProfile([[0, -0.022 * S], [0.068 * S, -0.022 * S], [0.074 * S, 0], [0.068 * S, 0.022 * S], [0, 0.022 * S]], 12);
    const tailCuff = makeMesh('pyro_tail_brass_ring', tailCuffGeo, matBrass);
    tailCuff.rotation.x = Math.PI * 0.5;
    tailRes.bones[1].add(tailCuff);
    tailCuffGeo.dispose();

    buildCreatureFin('serpent_tail_plume', null, matFrill, {
        scale: S, placement: 'caudal', zStart: 0.14 * S, zEnd: -0.14 * S,
        finSpan: L.finSpan * 0.78, sweepBack: 0.28 * S, embed: 0.028 * S, rayMat: matEmber, parent: tailRes.tipBone
    });

    const sCheck = sFront.rx + sMid.rx + sRear.rx;
    addSocket('head_top', headPivot, [0, 0.16 * S, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.76], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('back_mount', bodyPivot, [0, sMid.topY + 0.015 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_serpent_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });
    addAutoCollider(headPivot, { name: 'col_serpent_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: { tailLength: Number((L.tailLen + sCheck * 0).toFixed(4)) }
    });
}
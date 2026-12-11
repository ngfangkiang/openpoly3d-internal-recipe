// Asset: quetzalcoatl_sky_serpent | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Feathered Quetzalcoatl Sky-Serpent with 3-Stage Z-Fold Avian Plumage, Skinned Neck & Serpentine Tail
// Rig: aquatic_flyer | Pivot: center (locked) | Style: vinyl_chibi Mesoamerican celestial serpent

export const meta = {
    id: 'quetzalcoatl_sky_serpent',
    name: 'Feathered Quetzalcoatl Sky-Serpent',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'feathered_wings', 'serpentine_tail', 'celestial_breath'],
    sceneTags: ['quetzalcoatl', 'sky_serpent', 'feathered_serpent', 'flying', 'dragon', 'mesoamerican', 'vinyl_chibi'],
    region: ['mesoamerican'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'jade_quetzal', options: ['jade_quetzal', 'obsidian_sun', 'celestial_azure'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.48, min: 1.25, max: 1.75, step: 0.125 },
        wingSpan: { type: 'number', group: 'proportion', default: 1.40, min: 1.10, max: 1.75, step: 0.15 },
        hasSunCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Jade Sky-Serpent', values: { colorway: 'jade_quetzal', accentColor: '', bodyLength: 1.48, wingSpan: 1.40, hasSunCrown: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Fledgling Plume Wyrm', values: { colorway: 'celestial_azure', accentColor: '', bodyLength: 1.25, wingSpan: 1.10, hasSunCrown: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Sovereign Quetzalcoatl', values: { colorway: 'obsidian_sun', accentColor: '', bodyLength: 1.75, wingSpan: 1.75, hasSunCrown: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Eclipse Star-Serpent', values: { colorway: 'jade_quetzal', accentColor: '#00E5FF', bodyLength: 1.50, wingSpan: 1.45, hasSunCrown: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wind Serpent', values: { colorway: 'obsidian_sun', accentColor: '#FF9E2C', bodyLength: 1.62, wingSpan: 1.55, hasSunCrown: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_aegis_wings', 'golden_arcane_vortex_rune', 'golden_abyssal_leviathan', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeFaceted,
        makeFeatherGeo, makeCanvasDecal, mountSurfaceDecal,
        createCreatureTorsoSpec, buildCreatureNeck, buildCreatureTail,
        makeCreatureHeadLoft, evalCreatureHeadPoint, makeConformedHeadArmor, buildCreatureFacialFeatures,
        makeBackMountWingChain, buildAvianWingPlumage,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jade_quetzal', 'obsidian_sun', 'celestial_azure'], 'jade_quetzal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.25, 1.75, 1.48);
    const wingSpan = clamp(options.wingSpan, 1.10, 1.75, 1.40);
    const hasSunCrown = options.hasSunCrown !== undefined ? Boolean(options.hasSunCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingSpan, hasSunCrown, nightMode, scale: S });

    const PALETTES = {
        jade_quetzal: {
            scales: '#1E7A56', belly: '#E8CFA0', plume: '#1BA882', covert: '#155B4A',
            tip: '#C93B4B', gold: '#D4A24C', ivory: '#F5EAD6', glow: '#00E5FF'
        },
        obsidian_sun: {
            scales: '#2A2F38', belly: '#D6A66E', plume: '#C93B4B', covert: '#5A252E',
            tip: '#FF9E2C', gold: '#E0AE42', ivory: '#F4E8D4', glow: '#FF9E2C'
        },
        celestial_azure: {
            scales: '#245FA8', belly: '#E6EDF5', plume: '#39A2DB', covert: '#1C3F73',
            tip: '#FFF6E5', gold: '#D9B664', ivory: '#F7F4EC', glow: '#5CE1FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.jade_quetzal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wingHalf = wingSpan * 0.5 * S;
    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.21 * S,
        chestRy: 0.24 * S,
        neckH: 0.34 * S,
        neckFwd: 0.28 * S,
        headLen: 0.44 * S,
        craniumW: 0.26 * S,
        craniumH: 0.23 * S,
        snoutW: 0.17 * S,
        snoutH: 0.14 * S,
        tailLen: 1.18 * S,
        wingSpanWorld: wingSpan * S,
        humerusLen: wingHalf * 0.32,
        radiusLen: wingHalf * 0.36,
        manusLen: wingHalf * 0.32,
        hasSunCrown
    });

    const matScales = makeMat('mat_quetzal_scales', 'organic_skin', {
        color: pal.scales, roughness: 0.42, metalness: 0.06, microKind: 'scales'
    });
    const matBelly = makeMat('mat_quetzal_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.56, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matPlume = makeMat('mat_quetzal_plume', 'cloth_accent', {
        color: pal.plume, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCovert = makeMat('mat_quetzal_covert', 'secondary_trim', {
        color: pal.covert, roughness: 0.64, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matTip = makeMat('mat_quetzal_tip', 'cloth_accent', {
        color: pal.tip, roughness: 0.58, metalness: 0.05
    });
    const matGold = makeMat('mat_quetzal_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIvory = makeMat('mat_quetzal_ivory', 'organic_skin', {
        color: pal.ivory, roughness: 0.34, metalness: 0.04, microKind: 'horn_bone'
    });
    const matGlow = makeMat('mat_quetzal_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSunDecal = makeCanvasDecal('decal_sun_medallion', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#3B2814';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F2C96B';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F2C96B';
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(a);
            ctx.beginPath();
            ctx.moveTo(-w * 0.055, -rOuter * 0.50);
            ctx.lineTo(0, -rOuter * 0.82);
            ctx.lineTo(w * 0.055, -rOuter * 0.50);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.34, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3B2814';
        ctx.lineWidth = w * 0.03;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.18, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 0.55 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jade_quetzal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_quetzal_scales) matByName.mat_quetzal_scales.color.set(p.scales);
        if (matByName.mat_quetzal_belly) matByName.mat_quetzal_belly.color.set(p.belly);
        if (matByName.mat_quetzal_plume) matByName.mat_quetzal_plume.color.set(p.plume);
        if (matByName.mat_quetzal_covert) matByName.mat_quetzal_covert.color.set(p.covert);
        if (matByName.mat_quetzal_tip) matByName.mat_quetzal_tip.color.set(p.tip);
        if (matByName.mat_quetzal_gold) matByName.mat_quetzal_gold.color.set(p.gold);
        if (matByName.mat_quetzal_ivory) matByName.mat_quetzal_ivory.color.set(p.ivory);
        if (matByName.mat_quetzal_glow) {
            matByName.mat_quetzal_glow.color.set(g);
            setDayEmissive(matByName.mat_quetzal_glow, g, 0.42);
            setNightEmissive(matByName.mat_quetzal_glow, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-28, 28] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.22, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.74, 0.56, 0.04 * S, {
        dorsalRidge: 0.14, sternalKeel: 0.16, bellyFlat: 0.08
    });
    const torsoMesh = markNamedPart(makeMesh('quetzal_torso', torsoSpec.makeTorsoGeo(), matScales));
    bodyOffset.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.18, L.len * 0.64, 0.012 * S, 1 / (sMid.rx * 1.04), 0, { oval: 0.88 });
    const bellyMesh = makeMesh('quetzal_belly_plate', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0.02 * S);
    bodyOffset.add(bellyMesh);
    bellyGeo.dispose();

    for (let i = 0; i < 5; i++) {
        const zScute = L.halfL * (0.48 - i * 0.24);
        const sl = torsoSpec.evalAtZ(zScute);
        const scuteGeo = makeRoundedBox(sl.rx * 1.12, 0.022 * S, 0.10 * S, 0.008 * S, 2);
        const scute = makeMesh(`quetzal_belly_scute_${i}`, scuteGeo, matBelly);
        scute.position.set(0, sl.botY + 0.004 * S, zScute);
        scute.rotation.x = 0.08;
        bodyOffset.add(scute);
        scuteGeo.dispose();
    }

    for (let i = 0; i < 7; i++) {
        const u = i / 6;
        const zSpine = L.halfL * (0.50 - u * 1.12);
        const pt = torsoSpec.evalSurfaceAt(zSpine, 0, -0.012 * S);
        const fLen = (0.24 - u * 0.06) * S;
        const fGeo = makeFeatherGeo(fLen, 0.068 * S, 0.012 * S, { droop: 0.05 * S, style: 'plume_phoenix' });
        const fMesh = makeMesh(`quetzal_dorsal_plume_${i}`, fGeo, i % 2 === 0 ? matPlume : matTip);
        fMesh.position.set(pt[0], pt[1], pt[2]);
        fMesh.rotation.set(Math.PI * 0.68, 0, 0);
        bodyOffset.add(fMesh);
        fGeo.dispose();
    }

    const asymPt = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.14, 72 * Math.PI / 180, 0.004 * S);
    const amuletBaseGeo = makeLatheProfile([[0, -0.010 * S], [0.056 * S, -0.010 * S], [0.062 * S, 0], [0.054 * S, 0.012 * S], [0, 0.012 * S]], 14);
    const amuletBase = makeMesh('quetzal_flank_amulet_l', amuletBaseGeo, matGold);
    amuletBase.position.set(asymPt.pos[0], asymPt.pos[1], asymPt.pos[2]);
    amuletBase.rotation.set(0, 0, -Math.PI * 0.44);
    bodyOffset.add(amuletBase);
    amuletBaseGeo.dispose();
    const amuletGem = makeMesh('quetzal_flank_amulet_gem_l', makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)), matGlow, false);
    amuletGem.position.set(asymPt.pos[0] + 0.014 * S, asymPt.pos[1] + 0.004 * S, asymPt.pos[2]);
    bodyOffset.add(amuletGem);

    const neck = buildCreatureNeck(torsoSpec, bodyOffset, matScales, {
        scale: S,
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.56,
        rMid: L.chestRy * 0.44,
        rTip: L.chestRy * 0.36,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        boneCount: 3,
        name: 'quetzal_neck',
        pivotName: 'neck_pivot',
        bonePrefix: 'neck'
    });
    markNamedPart(neck.neckPivot);
    for (const b of neck.bones) {
        registerJoint(b, { role: 'neck_flex', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-20, 20], y: [-28, 28], z: [-15, 15] } });
    }

    for (let i = 0; i < 4; i++) {
        const u = 0.22 + i * 0.20;
        const throat = neck.evalNeckSurfaceAt(u, Math.PI, 0.004 * S);
        const plateGeo = makeRoundedBox(throat.radius * 1.45, 0.018 * S, 0.068 * S, 0.006 * S, 2);
        const plate = makeMesh(`quetzal_throat_scute_${i}`, plateGeo, matBelly);
        plate.position.set(throat.localPos[0], throat.localPos[1], throat.localPos[2]);
        plate.rotation.x = throat.rotX;
        throat.bone.add(plate);
        plateGeo.dispose();
    }

    for (let i = 0; i < 4; i++) {
        const u = 0.18 + i * 0.22;
        const nape = neck.evalNeckAt(u, -0.006 * S);
        const maneGeo = makeFeatherGeo(0.20 * S, 0.064 * S, 0.011 * S, { droop: 0.04 * S, style: 'plume_phoenix' });
        const mane = makeMesh(`quetzal_neck_mane_${i}`, maneGeo, i % 2 === 0 ? matPlume : matCovert);
        mane.position.set(nape.localPos[0], nape.localPos[1], nape.localPos[2]);
        mane.rotation.set(Math.PI * 0.72, 0, 0);
        nape.bone.add(mane);
        maneGeo.dispose();
    }

    if (L.hasSunCrown) {
        const collarFrame = neck.evalNeckAt(0.16, 0);
        const rCollar = collarFrame.radius * 1.26;
        const collarPts = [];
        for (let i = 0; i <= 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([Math.sin(a) * rCollar, Math.cos(a) * rCollar * 0.18, Math.cos(a) * rCollar]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.022 * S, 16, 8, { closed: true, profile: 'd_trim' });
        const collarMesh = markNamedPart(makeMesh('quetzal_gold_gorget', collarGeo, matGold));
        collarMesh.position.set(collarFrame.localPos[0], collarFrame.localPos[1], collarFrame.localPos[2]);
        collarFrame.bone.add(collarMesh);
        collarGeo.dispose();

        const frontGemPos = neck.evalNeckSurfaceAt(0.16, Math.PI, 0.022 * S);
        const gorgetGem = makeMesh('quetzal_gorget_gem', makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)), matGlow, false);
        gorgetGem.position.set(frontGemPos.localPos[0], frontGemPos.localPos[1], frontGemPos.localPos[2]);
        frontGemPos.bone.add(gorgetGem);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neck.tipBone, neck.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-40, 40], z: [-18, 18] }
    }));
    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.02 * S,
        browRidge: 0.16,
        cheekboneFlare: 0.14
    };
    const headMesh = markNamedPart(makeMesh('quetzal_head', makeCreatureHeadLoft(headSpec), matScales));
    headPivot.add(headMesh);
    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matScales, trim: matGold, horn: matGold, teeth: matIvory
    }, {
        archetypeRole: 'draconic', irisColor: glowHex, pupilShape: 'slit',
        hasArticulatedJaw: true, fangPairs: 2, jawOpenRatio: 0.18
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hRoot = evalCreatureHeadPoint(headSpec, 0.24, sgn * 36, -0.014 * S);
        const hornGeo = makeTaperedTube([
            hRoot,
            [hRoot[0] + sgn * 0.055 * S, hRoot[1] + 0.095 * S, hRoot[2] - 0.11 * S],
            [hRoot[0] + sgn * 0.082 * S, hRoot[1] + 0.145 * S, hRoot[2] - 0.24 * S]
        ], [0.026 * S, 0.017 * S, 0.005 * S], 10, 8);
        headPivot.add(makeMesh(`quetzal_horn_${tag}`, hornGeo, matGold));
        hornGeo.dispose();

        const wRoot = evalCreatureHeadPoint(headSpec, 0.78, sgn * 56, -0.018 * S);
        const whiskerGeo = makeTaperedTube([
            wRoot,
            [wRoot[0] + sgn * 0.09 * S, wRoot[1] - 0.02 * S, wRoot[2] + 0.04 * S],
            [wRoot[0] + sgn * 0.17 * S, wRoot[1] + 0.025 * S, wRoot[2] - 0.07 * S],
            [wRoot[0] + sgn * 0.20 * S, wRoot[1] - 0.015 * S, wRoot[2] - 0.19 * S]
        ], [0.012 * S, 0.009 * S, 0.006 * S, 0.003 * S], 12, 6);
        headPivot.add(makeMesh(`quetzal_barbel_${tag}`, whiskerGeo, matGold));
        whiskerGeo.dispose();

        for (let f = 0; f < 3; f++) {
            const ruffPt = evalCreatureHeadPoint(headSpec, 0.22, sgn * (74 + f * 12), -0.010 * S);
            const ruffGeo = makeFeatherGeo((0.22 - f * 0.025) * S, 0.058 * S, 0.010 * S, { side: tag, droop: 0.03 * S, style: 'plume_phoenix' });
            const ruff = makeMesh(`quetzal_cheek_ruff_${tag}_${f}`, ruffGeo, f === 1 ? matTip : matPlume);
            ruff.position.set(ruffPt[0], ruffPt[1], ruffPt[2]);
            ruff.rotation.set(0.24 - f * 0.14, Math.PI + sgn * (0.48 + f * 0.12), sgn * 0.25);
            headPivot.add(ruff);
            ruffGeo.dispose();
        }
    }

    if (L.hasSunCrown) {
        const crownBandGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.12, tEnd: 0.44, spanAngleDeg: 118, thickness: 0.016 * S, clearance: 0.006 * S, crestHeight: 0.035 * S
        });
        headPivot.add(markNamedPart(makeMesh('quetzal_sun_diadem', crownBandGeo, matGold)));
        crownBandGeo.dispose();

        const diskAnchor = evalCreatureHeadPoint(headSpec, 0.28, 0, 0.048 * S);
        const rDisk = 0.088 * S;
        const diskGeo = makeLatheProfile([
            [0, -0.012 * S], [rDisk, -0.012 * S], [rDisk * 1.04, 0], [rDisk * 0.94, 0.012 * S], [0, 0.012 * S]
        ], 18);
        const sunDisk = markNamedPart(makeMesh('quetzal_sun_disk', diskGeo, matGold));
        sunDisk.position.set(diskAnchor[0], diskAnchor[1] + 0.024 * S, diskAnchor[2] - 0.015 * S);
        sunDisk.rotation.x = Math.PI * 0.42;
        headPivot.add(sunDisk);
        diskGeo.dispose();

        mountSurfaceDecal('quetzal_sun_glyph_decal', sunDisk, matSunDecal, [rDisk * 1.65, rDisk * 1.65], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });

        for (let i = -2; i <= 2; i++) {
            const ang = i * 0.28;
            const cLen = (0.34 - Math.abs(i) * 0.045) * S;
            const cGeo = makeFeatherGeo(cLen, 0.068 * S, 0.012 * S, { droop: 0.06 * S, style: 'plume_phoenix' });
            const cMesh = makeMesh(`quetzal_crown_plume_${i + 2}`, cGeo, Math.abs(i) === 1 ? matTip : matPlume);
            cMesh.position.set(diskAnchor[0] + Math.sin(ang) * 0.035 * S, diskAnchor[1] + 0.02 * S, diskAnchor[2] - 0.025 * S);
            cMesh.rotation.set(Math.PI * 0.62, ang * 0.65, -ang * 0.85);
            headPivot.add(cMesh);
            cGeo.dispose();
        }

        for (const sgn of [-1, 1]) {
            const spoolPt = evalCreatureHeadPoint(headSpec, 0.20, sgn * 90, 0.006 * S);
            const spoolGeo = makeLatheProfile([
                [0, -0.014 * S], [0.038 * S, -0.014 * S], [0.030 * S, 0], [0.042 * S, 0.014 * S], [0, 0.014 * S]
            ], 12);
            const spool = makeMesh(`quetzal_ear_spool_${sgn > 0 ? 'l' : 'r'}`, spoolGeo, matGold);
            spool.position.set(spoolPt[0], spoolPt[1] - 0.01 * S, spoolPt[2]);
            spool.rotation.z = -sgn * Math.PI * 0.5;
            headPivot.add(spool);
            spoolGeo.dispose();
        }
    } else {
        const browPt = evalCreatureHeadPoint(headSpec, 0.30, 0, -0.006 * S);
        for (let i = -1; i <= 1; i++) {
            const crestGeo = makeFeatherGeo((0.26 - Math.abs(i) * 0.04) * S, 0.056 * S, 0.010 * S, { droop: 0.05 * S, style: 'avian_organic' });
            const crest = makeMesh(`quetzal_natural_crest_${i + 1}`, crestGeo, i === 0 ? matTip : matPlume);
            crest.position.set(browPt[0] + i * 0.024 * S, browPt[1], browPt[2]);
            crest.rotation.set(Math.PI * 0.68, i * 0.22, -i * 0.25);
            headPivot.add(crest);
            crestGeo.dispose();
        }
    }

    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapulaPos = torsoSpec.evalSurfaceAt(L.halfL * 0.40, sgn * (58 * Math.PI / 180), -0.020 * S);
        const flankAnchor = torsoSpec.evalSurfaceAt(-L.halfL * 0.34, sgn * (78 * Math.PI / 180), -0.010 * S);
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            scapulaPos,
            flankAnchorInHub: flankAnchor,
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: 0.08
        });
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);
        wingChains[side] = chain;

        buildAvianWingPlumage(chain, {
            primary: matPlume,
            covert: matCovert,
            tip: matTip,
            frame: matGold
        }, {
            scale: S,
            style: 'plume_phoenix',
            scapularCount: 4,
            secondaryCount: 7,
            primaryCount: 7,
            includeLeadingArm: true
        });

        const claspGeo = makeRoundedBox(0.055 * S, 0.036 * S, 0.072 * S, 0.012 * S, 2);
        const clasp = makeMesh(`quetzal_wing_clasp_${side}`, claspGeo, matGold);
        clasp.position.set(sgn * 0.03 * S, 0.022 * S, 0.01 * S);
        chain.shoulderHost.add(clasp);
        claspGeo.dispose();
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matScales, {
        scale: S,
        style: 'aquatic_propulsion',
        name: 'quetzal_tail',
        length: L.tailLen,
        droopY: -0.08 * S,
        rMid: 0.095 * S,
        rTip: 0.036 * S,
        boneCount: 4,
        bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-40, 40] } });
    }

    for (let i = 0; i < 3; i++) {
        const b = tailRes.bones[i];
        const tPlumeGeo = makeFeatherGeo((0.20 - i * 0.025) * S, 0.056 * S, 0.010 * S, { droop: 0.04 * S, style: 'plume_phoenix' });
        const tPlume = makeMesh(`quetzal_tail_dorsal_plume_${i}`, tPlumeGeo, i === 1 ? matTip : matPlume);
        tPlume.position.set(0, (0.075 - i * 0.018) * S, -0.06 * S);
        tPlume.rotation.set(Math.PI * 0.72, 0, 0);
        b.add(tPlume);
        tPlumeGeo.dispose();
    }

    if (L.hasSunCrown) {
        const cuffGeo = makeLatheProfile([
            [0, -0.045 * S], [0.050 * S, -0.045 * S], [0.058 * S, 0], [0.046 * S, 0.045 * S], [0, 0.045 * S]
        ], 12);
        const cuff = makeMesh('quetzal_tail_rattle_cuff', cuffGeo, matGold);
        cuff.rotation.x = Math.PI * 0.5;
        cuff.position.set(0, 0, 0.015 * S);
        tailRes.tipBone.add(cuff);
        cuffGeo.dispose();
    }

    for (let i = -2; i <= 2; i++) {
        const fanAng = i * 0.26;
        const fanLen = (0.44 - Math.abs(i) * 0.05) * S;
        const fanGeo = makeFeatherGeo(fanLen, 0.088 * S, 0.013 * S, { droop: 0.06 * S, style: 'plume_phoenix' });
        const fanMesh = makeMesh(`quetzal_tail_fan_${i + 2}`, fanGeo, Math.abs(i) === 1 ? matTip : matPlume);
        fanMesh.position.set(0, 0, 0.032 * S);
        fanMesh.rotation.set(0.08, Math.PI + fanAng, fanAng * 0.15);
        tailRes.tipBone.add(fanMesh);
        fanGeo.dispose();
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.58, L.headLen * 0.12], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.03 * S, L.headLen * 0.76], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('rider_seat', bodyOffset, [0, L.chestRy * 0.96, L.halfL * 0.08], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(bodyOffset, { name: 'col_quetzal_torso', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        addCollider({
            name: `col_quetzal_wing_${side}`,
            type: 'box',
            parentNode: wingChains[side].elbowPivot,
            center: [sgn * L.radiusLen * 0.5, 0.02 * S, -0.14 * S],
            rot: [0, -sgn * 0.16, 0],
            halfExtents: [L.radiusLen * 0.85, 0.08 * S, 0.28 * S],
            layer: 'creature'
        });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(L.wingSpanWorld.toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}
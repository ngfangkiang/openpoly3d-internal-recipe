// Asset: river_spirit_sprite | Pack: underwater | OpenPoly3D V1.0 Recipe
// Vinyl chibi freshwater guardian sprite with articulated pectoral fins, ribbon tail, and swappable crown crests.
// Rig: aquatic_flyer (body_pivot -> head_pivot/jaw_pivot, fin_l/r_pivot, tail_pivot -> tail_1..4_bone).

export const meta = {
    id: 'river_spirit_sprite',
    name: 'River Spirit Sprite',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'floating_companion', 'bioluminescent_crest'],
    sceneTags: ['aquatic', 'river', 'spirit', 'sprite', 'water_elemental', 'companion', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'river_jade', options: ['river_jade', 'lotus_blossom', 'moonlit_indigo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.25, min: 1.05, max: 1.50, step: 0.15 },
        finSpan: { type: 'number', group: 'proportion', default: 0.50, min: 0.36, max: 0.64, step: 0.07 },
        crestStyle: { type: 'select', group: 'structure', default: 'lotus_crown', options: ['lotus_crown', 'dewdrop_halo', 'coral_antlers'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Jade Lotus Sprite', values: { colorway: 'river_jade', accentColor: '', bodyLength: 1.25, finSpan: 0.50, crestStyle: 'lotus_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Dewdrop Hatchling', values: { colorway: 'lotus_blossom', accentColor: '', bodyLength: 1.05, finSpan: 0.36, crestStyle: 'dewdrop_halo', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder River Sovereign', values: { colorway: 'moonlit_indigo', accentColor: '', bodyLength: 1.50, finSpan: 0.64, crestStyle: 'coral_antlers', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Moonlit Spirit Glow', values: { colorway: 'river_jade', accentColor: '#00E5FF', bodyLength: 1.25, finSpan: 0.54, crestStyle: 'dewdrop_halo', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Blossom Antler Sprite', values: { colorway: 'lotus_blossom', accentColor: '#FF9E2C', bodyLength: 1.35, finSpan: 0.57, crestStyle: 'coral_antlers', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['lotus_pond_shrine', 'koi_lantern_companion', 'river_reed_staff', 'dewdrop_water_aura'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureFin, buildCreatureTail, makeTaperedTube, makeCurvedPatch, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['river_jade', 'lotus_blossom', 'moonlit_indigo'], 'river_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.05, 1.50, 1.25);
    const finSpan = clamp(options.finSpan, 0.36, 0.64, 0.50);
    const crestStyle = pick(options.crestStyle, ['lotus_crown', 'dewdrop_halo', 'coral_antlers'], 'lotus_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, finSpan, crestStyle, nightMode, scale: S });

    const PALETTES = {
        river_jade: { body: '#2F9B94', belly: '#E6F7F2', fin: '#6AD7CE', petal: '#F28CA3', leaf: '#3B8C5A', brass: '#D4A24C', glass: '#8FD3F4', glow: '#00E5FF' },
        lotus_blossom: { body: '#D97B93', belly: '#FFF2EC', fin: '#F4B6C2', petal: '#FFF6E5', leaf: '#4B9B64', brass: '#E0B25A', glass: '#B8E8FF', glow: '#FF9E2C' },
        moonlit_indigo: { body: '#3B4C8C', belly: '#DCE6FA', fin: '#7698E0', petal: '#C8A2FF', leaf: '#2E6F68', brass: '#D8C27A', glass: '#9CE0FF', glow: '#4DE8FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.river_jade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.22 * S,
        chestRy: 0.25 * S,
        headLen: 0.44 * S,
        finSpan: finSpan * S,
        tailLen: 0.78 * S,
        rPearl: 0.024 * S,
        rMedallion: 0.056 * S,
        rOrb: 0.036 * S
    });

    const matBody = makeMat('mat_spirit_body', 'organic_skin', { color: pal.body, roughness: 0.38, metalness: 0.05, microKind: 'scales' });
    const matBelly = makeMat('mat_spirit_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02 });
    const matFin = makeMat('mat_spirit_fin', 'secondary_trim', { color: pal.fin, roughness: 0.34, metalness: 0.04, clearcoat: 0.25 });
    const matPetal = makeMat('mat_spirit_petal', 'cloth_accent', { color: pal.petal, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeaf = makeMat('mat_spirit_leaf', 'cloth_accent', { color: pal.leaf, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_spirit_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.85 });
    const matGlass = makeMat('mat_spirit_glass', 'glass_clear', { color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.72, depthWrite: false });
    const matBlush = makeMat('mat_spirit_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.46, metalness: 0.02 });
    const matGlow = makeMat('mat_spirit_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_spirit_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#183C42';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = w * 0.045;
        for (let k = -1; k <= 1; k++) {
            const wy = cy + k * w * 0.16;
            ctx.beginPath();
            ctx.moveTo(cx - r * 0.55, wy);
            ctx.bezierCurveTo(cx - r * 0.22, wy - w * 0.12, cx + r * 0.22, wy + w * 0.12, cx + r * 0.55, wy);
            ctx.stroke();
        }
    }, { size: 256, clipCircle: true, roughness: 0.22, metalness: 0.15, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.river_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spirit_body) matByName.mat_spirit_body.color.set(p.body);
        if (matByName.mat_spirit_belly) matByName.mat_spirit_belly.color.set(p.belly);
        if (matByName.mat_spirit_fin) matByName.mat_spirit_fin.color.set(p.fin);
        if (matByName.mat_spirit_petal) matByName.mat_spirit_petal.color.set(p.petal);
        if (matByName.mat_spirit_leaf) matByName.mat_spirit_leaf.color.set(p.leaf);
        if (matByName.mat_spirit_brass) matByName.mat_spirit_brass.color.set(p.brass);
        if (matByName.mat_spirit_glass) matByName.mat_spirit_glass.color.set(p.glass);
        if (matByName.mat_spirit_glow) {
            matByName.mat_spirit_glow.color.set(g);
            setDayEmissive(matByName.mat_spirit_glow, g, 0.40);
            setNightEmissive(matByName.mat_spirit_glow, g, 1.60);
        }
        if (matByName.mat_spirit_seal_decal) {
            setDayEmissive(matByName.mat_spirit_seal_decal, g, 0.18);
            setNightEmissive(matByName.mat_spirit_seal_decal, g, 0.85);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.76, 0.60, 0.03 * S, { dorsalRidge: 0.08, sternalKeel: 0.12 });
    const torsoMesh = markNamedPart(makeMesh('spirit_torso', torsoSpec.makeTorsoGeo(), matBody));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.66);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.30, L.len * 0.58, 0.010 * S, 1 / (sMid.rx * 1.04), 0, { oval: 0.88 });
    const bellyMesh = makeMesh('spirit_belly', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.004 * S, 0.02 * S);
    bodyPivot.add(bellyMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let gIdx = 0; gIdx < 2; gIdx++) {
            const gz = L.halfL * (0.54 - gIdx * 0.14);
            const gPt = torsoSpec.evalSurfaceAt(gz, sgn * (94 * Math.PI / 180), 0.003 * S);
            const gScale = 1 - gIdx * 0.18;
            const gillGeo = makeTaperedTube(
                [[0, 0.072 * S * gScale, 0.018 * S], [sgn * 0.012 * S, 0, 0], [0, -0.072 * S * gScale, 0.018 * S]],
                [0.008 * S, 0.014 * S, 0.008 * S], 8, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
            );
            const gill = makeMesh(`spirit_gill_${tag}_${gIdx + 1}`, gillGeo, gIdx === 0 ? matFin : matBelly);
            gill.position.set(gPt[0], gPt[1], gPt[2]);
            bodyPivot.add(gill);
        }
    }

    for (let i = 0; i < 4; i++) {
        const pz = L.halfL * (0.42 - i * 0.28);
        const pPt = torsoSpec.evalSurfaceAt(pz, 0, 0.002 * S);
        const rP = L.rPearl * (1.0 - i * 0.12);
        const pearlGeo = makeLatheProfile([[0, -rP], [rP * 0.92, -rP * 0.25], [rP, 0.1 * rP], [rP * 0.65, rP * 0.78], [0, rP]], 10);
        const pearl = makeMesh(`spirit_dorsal_pearl_${i + 1}`, pearlGeo, matGlow, false);
        pearl.position.set(pPt[0], pPt[1] - 0.004 * S, pPt[2]);
        bodyPivot.add(pearl);
    }

    const collarPts = [];
    for (let i = 0; i <= 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        collarPts.push(torsoSpec.evalSurfaceAt(L.halfL * 0.68, ang, 0.005 * S));
    }
    const collarMesh = makeMesh('spirit_collar_ring', makeTaperedTube(collarPts, 0.012 * S, 20, 6, { closed: true }), matBrass);
    bodyPivot.add(collarMesh);

    const medGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rMedallion * 0.92, -0.014 * S],
        [L.rMedallion, -0.004 * S], [L.rMedallion, 0.008 * S],
        [L.rMedallion * 0.88, 0.014 * S], [0, 0.014 * S]
    ], 16);
    const medallion = markNamedPart(makeMesh('spirit_medallion', medGeo, matBrass));
    medallion.rotation.x = Math.PI * 0.5;
    medallion.position.set(0, sFront.botY + 0.012 * S, L.halfL * 0.69);
    bodyPivot.add(medallion);
    mountSurfaceDecal('spirit_medallion_decal', medallion, matSealDecal, [L.rMedallion * 1.62, L.rMedallion * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: medallion
    });

    const sashPts = [];
    for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        const sz = L.halfL * (0.48 - t * 0.78);
        const sAng = (-125 + t * 140) * Math.PI / 180;
        sashPts.push(torsoSpec.evalSurfaceAt(sz, sAng, 0.004 * S));
    }
    const sashMesh = makeMesh('spirit_asymmetric_sash', makeTaperedTube(sashPts, [0.010 * S, 0.015 * S, 0.012 * S], 16, 6, { profile: 'strap', aspect: 0.45 }), matPetal);
    bodyPivot.add(sashMesh);

    const charmPt = torsoSpec.evalSurfaceAt(L.halfL * 0.08, -96 * Math.PI / 180, 0.008 * S);
    const charmGeo = makeTaperedTube(
        [[0, 0.036 * S, 0.012 * S], [-0.014 * S, 0.012 * S, 0.022 * S], [-0.016 * S, -0.022 * S, 0.006 * S], [-0.004 * S, -0.036 * S, -0.018 * S]],
        [0.016 * S, 0.022 * S, 0.015 * S, 0.006 * S], 10, 6
    );
    const charm = makeMesh('spirit_jade_charm', charmGeo, matGlow, false);
    charm.position.set(charmPt[0], charmPt[1], charmPt[2]);
    bodyPivot.add(charm);

    const bellGeo = makeLatheProfile([[0, -0.018 * S], [0.016 * S, -0.014 * S], [0.020 * S, 0], [0.014 * S, 0.016 * S], [0, 0.020 * S]], 10);
    const bell = makeMesh('spirit_charm_bell', bellGeo, matBrass);
    bell.position.set(charmPt[0] - 0.012 * S, charmPt[1] - 0.042 * S, charmPt[2] + 0.004 * S);
    bodyPivot.add(bell);

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.03 * S, L.halfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const headSpec = {
        headProfile: 'abyssal_predator', headLen: L.headLen,
        craniumW: 0.34 * S, craniumH: 0.30 * S,
        snoutW: 0.21 * S, snoutH: 0.15 * S,
        snoutDrop: 0.02 * S, browRidge: 0.05, cheekboneFlare: 0.14
    };
    const headMesh = markNamedPart(makeMesh('spirit_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matBody, trim: matFin }, {
        archetypeRole: 'abyssal_predator', irisColor: glowHex, pupilShape: 'round', fangPairs: 0, jawOpenRatio: 0.06, browFierceness: 0.12
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const blushPt = evalCreatureHeadPoint(headSpec, 0.56, sgn * 82, 0.002 * S);
        const blushGeo = makeLatheProfile([[0, -0.006 * S], [0.024 * S, -0.004 * S], [0.026 * S, 0.003 * S], [0, 0.006 * S]], 10);
        const blush = makeMesh(`spirit_blush_${tag}`, blushGeo, matBlush, false);
        blush.rotation.z = sgn * Math.PI * 0.5;
        blush.position.set(blushPt[0], blushPt[1] - 0.012 * S, blushPt[2]);
        headPivot.add(blush);

        const barbBase = evalCreatureHeadPoint(headSpec, 0.68, sgn * 112, -0.025 * S);
        const barbGeo = makeTaperedTube([
            barbBase,
            [barbBase[0] + sgn * 0.08 * S, barbBase[1] - 0.03 * S, barbBase[2] + 0.02 * S],
            [barbBase[0] + sgn * 0.17 * S, barbBase[1] - 0.01 * S, barbBase[2] - 0.09 * S],
            [barbBase[0] + sgn * 0.22 * S, barbBase[1] + 0.04 * S, barbBase[2] - 0.22 * S]
        ], [0.013 * S, 0.010 * S, 0.007 * S, 0.004 * S], 12, 6);
        headPivot.add(makeMesh(`spirit_barbel_${tag}`, barbGeo, matFin));

        const tipGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
        const tip = makeMesh(`spirit_barbel_tip_${tag}`, tipGeo, matGlow, false);
        tip.position.set(barbBase[0] + sgn * 0.22 * S, barbBase[1] + 0.04 * S, barbBase[2] - 0.22 * S);
        headPivot.add(tip);

        const earBase = evalCreatureHeadPoint(headSpec, 0.26, sgn * 84, -0.025 * S);
        const earGeo = makeCurvedPatch(0.16 * S, 0.11 * S, 0.012 * S, sgn * 2.2, 1.4, { oval: 0.78 });
        const ear = makeMesh(`spirit_ear_fin_${tag}`, earGeo, matFin);
        ear.position.set(earBase[0] + sgn * 0.055 * S, earBase[1] + 0.015 * S, earBase[2] - 0.035 * S);
        ear.rotation.set(0.18, sgn * 0.52, sgn * 0.24);
        headPivot.add(ear);

        const earRayGeo = makeTaperedTube([
            earBase,
            [earBase[0] + sgn * 0.07 * S, earBase[1] + 0.02 * S, earBase[2] - 0.04 * S],
            [earBase[0] + sgn * 0.13 * S, earBase[1] + 0.035 * S, earBase[2] - 0.09 * S]
        ], [0.008 * S, 0.006 * S, 0.003 * S], 8, 5);
        headPivot.add(makeMesh(`spirit_ear_ray_${tag}`, earRayGeo, matGlow, false));
    }

    const crownTop = evalCreatureHeadPoint(headSpec, 0.30, 0, -0.012 * S);
    if (crestStyle === 'lotus_crown') {
        const lotusAnchor = evalCreatureHeadPoint(headSpec, 0.32, 24, -0.014 * S);
        const lotusGroup = makeGroup('spirit_lotus_crown');
        lotusGroup.position.set(lotusAnchor[0], lotusAnchor[1], lotusAnchor[2]);
        lotusGroup.rotation.set(-0.10, 0.18, -0.22);
        headPivot.add(lotusGroup);

        const padGeo = makeLatheProfile([[0, -0.008 * S], [0.105 * S, -0.006 * S], [0.112 * S, 0.005 * S], [0.095 * S, 0.010 * S], [0, 0.006 * S]], 14);
        lotusGroup.add(makeMesh('spirit_lilypad_base', padGeo, matLeaf));

        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const petGeo = makeCurvedPatch(0.068 * S, 0.095 * S, 0.008 * S, 5.5, 4.2, { oval: 0.90 });
            const pet = makeMesh(`spirit_lotus_petal_${i + 1}`, petGeo, matPetal);
            pet.position.set(Math.sin(ang) * 0.046 * S, 0.042 * S, Math.cos(ang) * 0.046 * S);
            pet.rotation.set(-0.55, ang, 0);
            lotusGroup.add(pet);
        }

        const stamenGeo = makeLatheProfile([[0, 0], [0.032 * S, 0.006 * S], [0.036 * S, 0.026 * S], [0.022 * S, 0.040 * S], [0, 0.044 * S]], 10);
        lotusGroup.add(makeMesh('spirit_lotus_stamen', stamenGeo, matBrass));

        const lureGeo = makeTaperedTube([
            [crownTop[0], crownTop[1], crownTop[2]],
            [0, crownTop[1] + 0.18 * S, crownTop[2] + 0.14 * S],
            [0, crownTop[1] + 0.17 * S, crownTop[2] + 0.34 * S],
            [0, crownTop[1] + 0.10 * S, crownTop[2] + 0.42 * S]
        ], [0.010 * S, 0.008 * S, 0.006 * S, 0.004 * S], 12, 6);
        headPivot.add(makeMesh('spirit_dew_stalk', lureGeo, matFin));

        const dewDrop = makeMesh('spirit_dew_gem', makeFaceted(new THREE.OctahedronGeometry(0.040 * S, 0)), matGlow, false);
        dewDrop.position.set(0, crownTop[1] + 0.08 * S, crownTop[2] + 0.42 * S);
        headPivot.add(dewDrop);
    } else if (crestStyle === 'dewdrop_halo') {
        const claspGeo = makeLatheProfile([[0, -0.010 * S], [0.034 * S, -0.006 * S], [0.038 * S, 0.010 * S], [0.022 * S, 0.024 * S], [0, 0.028 * S]], 10);
        const clasp = makeMesh('spirit_halo_clasp', claspGeo, matBrass);
        clasp.position.set(crownTop[0], crownTop[1], crownTop[2]);
        headPivot.add(clasp);

        const haloPts = [];
        for (let i = 0; i <= 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            haloPts.push([Math.cos(ang) * 0.19 * S, crownTop[1] + 0.15 * S + Math.sin(ang) * 0.11 * S, crownTop[2] - 0.05 * S]);
        }
        const haloRing = makeMesh('spirit_dewdrop_halo_ring', makeTaperedTube(haloPts, 0.011 * S, 24, 6, { closed: true }), matGlass, false);
        haloRing.userData.allowFloat = true;
        headPivot.add(haloRing);

        const orbCoords = [
            [0.21 * S, crownTop[1] + 0.17 * S, crownTop[2] - 0.03 * S],
            [-0.19 * S, crownTop[1] + 0.21 * S, crownTop[2] - 0.06 * S],
            [0.03 * S, crownTop[1] + 0.28 * S, crownTop[2] - 0.04 * S]
        ];
        for (let i = 0; i < orbCoords.length; i++) {
            const oc = orbCoords[i];
            const orb = makeMesh(`spirit_halo_orb_${i + 1}`, makeFaceted(new THREE.OctahedronGeometry(L.rOrb * (1 - i * 0.12), 0)), matGlow, false);
            orb.position.set(oc[0], oc[1], oc[2]);
            orb.userData.allowFloat = true;
            headPivot.add(orb);

            const ringPts = [];
            for (let k = 0; k <= 10; k++) {
                const a = (k / 10) * Math.PI * 2;
                ringPts.push([Math.cos(a) * L.rOrb * 1.45, Math.sin(a) * L.rOrb * 0.45, Math.sin(a) * L.rOrb * 1.35]);
            }
            const oRing = makeMesh(`spirit_halo_orb_ring_${i + 1}`, makeTaperedTube(ringPts, 0.004 * S, 12, 5, { closed: true }), matBrass, false);
            oRing.position.set(oc[0], oc[1], oc[2]);
            oRing.userData.allowFloat = true;
            headPivot.add(oRing);
        }
    } else {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const aBase = evalCreatureHeadPoint(headSpec, 0.30, sgn * 32, -0.022 * S);
            const mainGeo = makeTaperedTube([
                aBase,
                [aBase[0] + sgn * 0.06 * S, aBase[1] + 0.10 * S, aBase[2] - 0.03 * S],
                [aBase[0] + sgn * 0.15 * S, aBase[1] + 0.22 * S, aBase[2] - 0.08 * S],
                [aBase[0] + sgn * 0.20 * S, aBase[1] + 0.31 * S, aBase[2] - 0.05 * S]
            ], [0.022 * S, 0.017 * S, 0.012 * S, 0.006 * S], 12, 6);
            headPivot.add(makeMesh(`spirit_antler_main_${tag}`, mainGeo, matGlass));

            const tine1Geo = makeTaperedTube([
                [aBase[0] + sgn * 0.09 * S, aBase[1] + 0.14 * S, aBase[2] - 0.05 * S],
                [aBase[0] + sgn * 0.16 * S, aBase[1] + 0.19 * S, aBase[2] + 0.04 * S]
            ], [0.012 * S, 0.005 * S], 8, 5);
            headPivot.add(makeMesh(`spirit_antler_tine_fwd_${tag}`, tine1Geo, matGlass));

            const tine2Geo = makeTaperedTube([
                [aBase[0] + sgn * 0.14 * S, aBase[1] + 0.21 * S, aBase[2] - 0.07 * S],
                [aBase[0] + sgn * 0.23 * S, aBase[1] + 0.25 * S, aBase[2] - 0.14 * S]
            ], [0.011 * S, 0.005 * S], 8, 5);
            headPivot.add(makeMesh(`spirit_antler_tine_aft_${tag}`, tine2Geo, matGlass));

            const bud1 = makeMesh(`spirit_antler_bud_top_${tag}`, makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)), matGlow, false);
            bud1.position.set(aBase[0] + sgn * 0.20 * S, aBase[1] + 0.31 * S, aBase[2] - 0.05 * S);
            headPivot.add(bud1);

            const bud2 = makeMesh(`spirit_antler_bud_fwd_${tag}`, makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), matGlow, false);
            bud2.position.set(aBase[0] + sgn * 0.16 * S, aBase[1] + 0.19 * S, aBase[2] + 0.04 * S);
            headPivot.add(bud2);
        }
        const leafGeo = makeCurvedPatch(0.07 * S, 0.10 * S, 0.008 * S, 3.2, 2.5, { oval: 0.85 });
        const sprig = makeMesh('spirit_antler_leaf_sprig', leafGeo, matLeaf);
        sprig.position.set(0.09 * S, crownTop[1] + 0.09 * S, crownTop[2] - 0.03 * S);
        sprig.rotation.set(-0.35, 0.42, -0.45);
        headPivot.add(sprig);
    }

    buildCreatureFin('spirit_dorsal_fin', torsoSpec, matFin, {
        scale: S, placement: 'dorsal', zStart: 0.28 * S, zEnd: -0.34 * S,
        finSpan: L.finSpan * 0.62, sweepBack: 0.26 * S, rayMat: matGlow, parent: bodyPivot
    });

    const finPivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.34, sgn * (104 * Math.PI / 180), -0.02 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-32, 32], z: [-28, 28] }
        }));
        finPivots[side] = finPivot;
        buildCreatureFin(`spirit_pectoral_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.14 * S, zEnd: -0.14 * S,
            finSpan: L.finSpan, sweepBack: 0.24 * S, rayMat: matGlow, parent: finPivot
        });

        const ribGeo = makeTaperedTube([
            [0, 0, -0.04 * S],
            [sgn * L.finSpan * 0.45, -0.02 * S, -0.18 * S],
            [sgn * L.finSpan * 0.82, 0.02 * S, -0.34 * S]
        ], [0.018 * S, 0.014 * S, 0.005 * S], 10, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0] });
        finPivot.add(makeMesh(`spirit_pectoral_ribbon_${side}`, ribGeo, matPetal));

        const pelvPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.30, sgn * (132 * Math.PI / 180), -0.015 * S);
        const pelvGeo = makeCurvedPatch(0.11 * S, 0.14 * S, 0.010 * S, sgn * 1.8, 1.5, { oval: 0.82 });
        const pelv = makeMesh(`spirit_pelvic_fin_${side}`, pelvGeo, matFin);
        pelv.position.set(pelvPt[0] + sgn * 0.035 * S, pelvPt[1] - 0.03 * S, pelvPt[2] - 0.03 * S);
        pelv.rotation.set(0.45, sgn * 0.42, sgn * 0.65);
        bodyPivot.add(pelv);
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'ribbon_vertical', name: 'spirit_tail',
        length: L.tailLen, rMid: 0.075 * S, rTip: 0.028 * S, boneCount: 4, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] } });
    }

    buildCreatureFin('spirit_caudal_fluke', null, matFin, {
        scale: S, placement: 'caudal', zStart: 0.14 * S, zEnd: -0.14 * S,
        finSpan: L.finSpan * 0.78, sweepBack: 0.30 * S, embed: 0.025 * S, rayMat: matGlow, parent: tailRes.tipBone
    });

    for (const vSgn of [-1, 1]) {
        const sTag = vSgn > 0 ? 'top' : 'bot';
        const cRibGeo = makeTaperedTube([
            [0, vSgn * 0.02 * S, 0.02 * S],
            [0, vSgn * 0.12 * S, -0.18 * S],
            [0, vSgn * 0.19 * S, -0.38 * S]
        ], [0.018 * S, 0.013 * S, 0.005 * S], 10, 6, { profile: 'ribbon', aspect: 1.45, normalHint: [0, 1, 0] });
        tailRes.tipBone.add(makeMesh(`spirit_caudal_ribbon_${sTag}`, cRibGeo, matPetal));
    }

    addSocket('head_top', headPivot, [0, 0.17 * S, 0.10 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.74], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('tail_fx', tailRes.tipBone, [0, 0, -0.08 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_spirit_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });
    addAutoCollider(finPivots.l, { name: 'col_spirit_fin_l', type: 'box', parentNode: finPivots.l, layer: 'creature' });
    addAutoCollider(finPivots.r, { name: 'col_spirit_fin_r', type: 'box', parentNode: finPivots.r, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            tailLength: Number(L.tailLen.toFixed(4)),
            finSpan: Number((L.finSpan * 2).toFixed(4))
        }
    });
}
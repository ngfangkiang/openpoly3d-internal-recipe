// Asset: river_boss_dragon | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2C aquatic_flyer) | Rig: aquatic_flyer | Pivot: center (locked)
// Features: Sinuous armored river dragon boss, articulated neck/jaw/fins/tail, asymmetric jade-brass relic, 3 crest variants

export const meta = {
    id: 'river_boss_dragon',
    name: 'River Boss Dragon',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'boss_enemy', 'bioluminescent_crest'],
    sceneTags: ['aquatic', 'dragon', 'river', 'boss', 'leviathan', 'eastern_dragon', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'jade_torrent', options: ['jade_torrent', 'crimson_koi', 'abyssal_storm'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.85, step: 0.15 },
        finSpan: { type: 'number', group: 'proportion', default: 0.62, min: 0.44, max: 0.82, step: 0.06 },
        crestStyle: { type: 'select', group: 'structure', default: 'antler_pearl', options: ['antler_pearl', 'horn_crown', 'fin_crest'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Jade River Sovereign',
            values: { colorway: 'jade_torrent', accentColor: '', bodyLength: 1.55, finSpan: 0.62, crestStyle: 'antler_pearl', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Koi Drake',
            values: { colorway: 'crimson_koi', accentColor: '', bodyLength: 1.25, finSpan: 0.44, crestStyle: 'fin_crest', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Tempest Elder Wyrm',
            values: { colorway: 'abyssal_storm', accentColor: '', bodyLength: 1.85, finSpan: 0.82, crestStyle: 'horn_crown', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Bioluminescent Surge',
            values: { colorway: 'jade_torrent', accentColor: '#00E5FF', bodyLength: 1.55, finSpan: 0.68, crestStyle: 'antler_pearl', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crowned Crimson Boss',
            values: { colorway: 'crimson_koi', accentColor: '#FF9E2C', bodyLength: 1.70, finSpan: 0.74, crestStyle: 'horn_crown', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['river_shrine_lantern', 'jade_spirit_koi', 'water_dragon_spear', 'tidal_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeFaceted,
        createCreatureTorsoSpec, buildCreatureNeck, buildCreatureTail, buildCreatureFin,
        makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures, makeConformedHeadArmor,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jade_torrent', 'crimson_koi', 'abyssal_storm'], 'jade_torrent');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.25, 1.85, 1.55);
    const finSpan = clamp(options.finSpan, 0.44, 0.82, 0.62);
    const crestStyle = pick(options.crestStyle, ['antler_pearl', 'horn_crown', 'fin_crest'], 'antler_pearl');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, finSpan, crestStyle, nightMode, scale: S });

    const PALETTES = {
        jade_torrent: {
            body: '#1D625A', belly: '#E5D6B5', fin: '#2E9180',
            horn: '#DCD0B4', metal: '#D4A24C', glow: '#00E5FF', sealBg: '#164943'
        },
        crimson_koi: {
            body: '#B93B31', belly: '#F2DFB8', fin: '#E08A34',
            horn: '#E8DCC6', metal: '#D4A24C', glow: '#FF9E2C', sealBg: '#7A231E'
        },
        abyssal_storm: {
            body: '#29355B', belly: '#92A6C4', fin: '#3D69A3',
            horn: '#D2DAE4', metal: '#B8C4D0', glow: '#FF3B6B', sealBg: '#1D2542'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.jade_torrent;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.25 * S,
        chestRy: 0.27 * S,
        neckH: 0.26 * S,
        neckFwd: 0.34 * S,
        headLen: 0.50 * S,
        craniumW: 0.32 * S,
        craniumH: 0.27 * S,
        snoutW: 0.21 * S,
        snoutH: 0.16 * S,
        finSpan: finSpan * S,
        tailLen: 0.92 * S,
        rMedallion: 0.068 * S
    });

    const matBody = makeMat('mat_dragon_body', 'organic_skin', {
        color: pal.body, roughness: 0.42, metalness: 0.06, microKind: 'scales', weathering: 'subtle'
    });
    const matBelly = makeMat('mat_dragon_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.56, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matFin = makeMat('mat_dragon_fin', 'secondary_trim', {
        color: pal.fin, roughness: 0.48, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matHorn = makeMat('mat_dragon_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.72, metalness: 0.04, microKind: 'horn_bone'
    });
    const matMetal = makeMat('mat_dragon_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_dragon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalSeal = makeCanvasDecal('mat_dragon_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = pal.sealBg;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.04;
        for (let i = 0; i < 3; i++) {
            const yOff = cy + (i - 1) * h * 0.16;
            ctx.beginPath();
            ctx.moveTo(cx - r * 0.58, yOff);
            ctx.bezierCurveTo(cx - r * 0.22, yOff - h * 0.11, cx + r * 0.22, yOff + h * 0.11, cx + r * 0.58, yOff);
            ctx.stroke();
        }
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.22, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jade_torrent;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dragon_body) matByName.mat_dragon_body.color.set(p.body);
        if (matByName.mat_dragon_belly) matByName.mat_dragon_belly.color.set(p.belly);
        if (matByName.mat_dragon_fin) matByName.mat_dragon_fin.color.set(p.fin);
        if (matByName.mat_dragon_horn) matByName.mat_dragon_horn.color.set(p.horn);
        if (matByName.mat_dragon_metal) matByName.mat_dragon_metal.color.set(p.metal);
        if (matByName.mat_dragon_glow) {
            matByName.mat_dragon_glow.color.set(g);
            setDayEmissive(matByName.mat_dragon_glow, g, 0.42);
            setNightEmissive(matByName.mat_dragon_glow, g, 1.65);
        }
        if (matByName.mat_dragon_seal_decal) {
            setDayEmissive(matByName.mat_dragon_seal_decal, g, 0.18);
            setNightEmissive(matByName.mat_dragon_seal_decal, g, 0.85);
        }
    });

    // 1. Root & Torso
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.76, 0.60, 0.04 * S, {
        dorsalRidge: 0.14, sternalKeel: 0.12,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.06, haunchFlare: 0.10 }
    });
    const torsoMesh = markNamedPart(makeMesh('dragon_torso', torsoSpec.makeTorsoGeo(), matBody));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.45);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.45);

    // Segmented ventral belly scutes
    const scuteCount = 6;
    for (let i = 0; i < scuteCount; i++) {
        const u = (i + 0.5) / scuteCount;
        const z = L.halfL * (0.58 - u * 1.12);
        const sl = torsoSpec.evalAtZ(z);
        const scuteGeo = makeCurvedPatch(sl.rx * 1.30, (L.len * 0.56) / scuteCount * 0.92, 0.012 * S, 1 / (sl.rx * 1.05), 0, { oval: 0.72 });
        const scute = makeMesh(`dragon_belly_scute_${i}`, scuteGeo, matBelly);
        scute.rotation.x = Math.PI * 0.5 + 0.06;
        scute.position.set(0, sl.botY + 0.004 * S - (i % 2) * 0.002 * S, z);
        bodyPivot.add(scute);
        scuteGeo.dispose();
    }

    // Flush sculpted gill operculum ridges along flanks
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let g = 0; g < 3; g++) {
            const zGill = L.halfL * (0.58 - g * 0.11);
            const gillPt = torsoSpec.evalSurfaceAt(zGill, sgn * (94 * Math.PI / 180), 0.003 * S);
            const hGill = (0.088 - g * 0.012) * S;
            const gillGeo = makeTaperedTube(
                [[0, hGill, 0.024 * S], [sgn * 0.014 * S, 0, 0], [0, -hGill, 0.024 * S]],
                [0.009 * S, 0.016 * S, 0.009 * S], 8, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
            );
            const gill = makeMesh(`dragon_gill_${tag}_${g}`, gillGeo, matFin);
            gill.position.set(gillPt[0], gillPt[1], gillPt[2]);
            bodyPivot.add(gill);
            gillGeo.dispose();
        }
    }

    // Dorsal armor flank ridges & lateral bioluminescent river runes
    const plateZList = [L.halfL * 0.42, L.halfL * 0.14, -L.halfL * 0.14, -L.halfL * 0.42];
    for (const [idx, zPos] of plateZList.entries()) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const frame = torsoSpec.evalSurfaceFrameAt(zPos, sgn * (32 * Math.PI / 180), -0.006 * S);
            const plateGeo = makeRoundedBox(0.052 * S, 0.022 * S, 0.12 * S, 0.008 * S, 2, 2.2, 0.85);
            const plate = makeMesh(`dragon_back_plate_${tag}_${idx}`, plateGeo, idx % 2 === 0 ? matMetal : matHorn);
            plate.position.set(frame.pos[0], frame.pos[1], frame.pos[2]);
            plate.rotation.set(frame.rotLongitudinal[0] - 0.10, frame.rotLongitudinal[1], frame.rotLongitudinal[2] - sgn * 0.42);
            bodyPivot.add(plate);
            plateGeo.dispose();

            const gemPt = torsoSpec.evalSurfaceAt(zPos, sgn * (74 * Math.PI / 180), -0.003 * S);
            const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
            const gem = makeMesh(`dragon_flank_rune_${tag}_${idx}`, gemGeo, matGlow, false);
            gem.position.set(gemPt[0], gemPt[1], gemPt[2]);
            gem.scale.set(0.65, 0.85, 1.35);
            bodyPivot.add(gem);
            gemGeo.dispose();
        }
    }

    // Hero Asymmetry: Left shoulder jade-and-brass boss relic pauldron + river seal medallion
    const asymFrame = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.34, 62 * Math.PI / 180, 0.006 * S);
    const pauldronGeo = makeCurvedPatch(0.22 * S, 0.24 * S, 0.018 * S, 1 / (sFront.rx * 1.15), 1 / (L.len * 0.55), { oval: 0.78 });
    const pauldron = markNamedPart(makeMesh('dragon_boss_pauldron_l', pauldronGeo, matMetal));
    pauldron.position.set(asymFrame.pos[0], asymFrame.pos[1], asymFrame.pos[2]);
    pauldron.rotation.set(0.12, Math.PI * 0.5, -0.35);
    bodyPivot.add(pauldron);
    pauldronGeo.dispose();

    const medGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rMedallion * 1.05, -0.014 * S],
        [L.rMedallion * 1.08, 0.004 * S], [L.rMedallion * 0.96, 0.014 * S], [0, 0.014 * S]
    ], 16);
    const medMesh = makeMesh('dragon_boss_medallion_l', medGeo, matMetal);
    medMesh.position.set(asymFrame.pos[0] + 0.020 * S, asymFrame.pos[1] + 0.012 * S, asymFrame.pos[2]);
    medMesh.rotation.set(0, 0, -Math.PI * 0.5 + 0.35);
    bodyPivot.add(medMesh);
    medGeo.dispose();

    mountSurfaceDecal('dragon_river_seal', medMesh, decalSeal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Asymmetric right-side battle scar fin-spurs
    for (let s = 0; s < 2; s++) {
        const spurPt = torsoSpec.evalSurfaceAt(L.halfL * (0.36 - s * 0.14), -64 * Math.PI / 180, -0.015 * S);
        const spurGeo = makeTaperedTube(
            [[0, 0, 0], [-0.055 * S, 0.032 * S, -0.05 * S], [-0.095 * S, 0.058 * S, -0.11 * S]],
            [0.022 * S, 0.014 * S, 0.004 * S], 8, 6
        );
        const spur = makeMesh(`dragon_flank_spur_r_${s}`, spurGeo, matHorn);
        spur.position.set(spurPt[0], spurPt[1], spurPt[2]);
        bodyPivot.add(spur);
        spurGeo.dispose();
    }

    // 2. Sinuous Draconic Neck
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matBody, {
        scale: S, zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.56, rMid: L.chestRy * 0.44, rTip: L.chestRy * 0.38,
        craniumW: L.craniumW, craniumH: L.craniumH,
        boneCount: 3, name: 'dragon_neck', pivotName: 'neck_pivot', bonePrefix: 'neck'
    });
    markNamedPart(neckRes.neckPivot);
    for (const nb of neckRes.bones) {
        registerJoint(nb, {
            role: 'neck_bend', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-22, 22], y: [-32, 32], z: [-15, 15] }
        });
    }

    // Dorsal neck fin-spines & ventral throat scutes
    for (let i = 0; i < 3; i++) {
        const u = 0.22 + i * 0.26;
        const dPt = neckRes.evalNeckAt(u, -0.008 * S);
        const spineGeo = makeTaperedTube(
            [[0, 0, 0], [0, 0.075 * S, -0.055 * S], [0, 0.115 * S, -0.125 * S]],
            [0.022 * S, 0.013 * S, 0.004 * S], 8, 6, { profile: 'd_trim', normalHint: [0, 1, 0] }
        );
        const spine = makeMesh(`dragon_neck_spine_${i}`, spineGeo, i === 1 ? matGlow : matFin);
        spine.position.set(dPt.localPos[0], dPt.localPos[1], dPt.localPos[2]);
        dPt.bone.add(spine);
        spineGeo.dispose();

        const vPt = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.002 * S);
        const throatGeo = makeRoundedBox(0.11 * S, 0.020 * S, 0.075 * S, 0.007 * S, 2, 2.2);
        const throat = makeMesh(`dragon_throat_scute_${i}`, throatGeo, matBelly);
        throat.position.set(vPt.localPos[0], vPt.localPos[1], vPt.localPos[2]);
        throat.rotation.x = vPt.rotX;
        vPt.bone.add(throat);
        throatGeo.dispose();
    }

    // 3. Head, Jaw, Facial Features & Crest Variants
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, neckRes.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.025 * S,
        browRidge: 0.14,
        cheekboneFlare: 0.14
    };
    const headMesh = markNamedPart(makeMesh('dragon_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matBody, trim: matFin, horn: matHorn, teeth: matHorn
    }, {
        archetypeRole: 'draconic', irisColor: glowHex, pupilShape: 'slit',
        browFierceness: 0.85, jawOpenRatio: 0.28, hasArticulatedJaw: true, fangPairs: 3
    });

    // Conformed snout & brow ridge armor
    const headArmorGeo = makeConformedHeadArmor(headSpec, {
        tStart: 0.14, tEnd: 0.78, spanAngleDeg: 82,
        thickness: 0.015 * S, clearance: 0.006 * S, crestHeight: 0.030 * S
    });
    const headArmor = markNamedPart(makeMesh('dragon_head_armor', headArmorGeo, crestStyle === 'fin_crest' ? matFin : matMetal));
    headPivot.add(headArmor);
    headArmorGeo.dispose();

    // Sweeping river-dragon whiskers (embedded >= 0.028*S into snout)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wAnchor = evalCreatureHeadPoint(headSpec, 0.76, sgn * 50, -0.028 * S);
        const wGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.10 * S, -0.02 * S, 0.06 * S],
            [sgn * 0.22 * S, 0.04 * S, -0.04 * S],
            [sgn * 0.30 * S, 0.12 * S, -0.22 * S],
            [sgn * 0.24 * S, 0.18 * S, -0.36 * S]
        ], [0.015 * S, 0.012 * S, 0.009 * S, 0.006 * S, 0.003 * S], 14, 6);
        const whisker = makeMesh(`dragon_whisker_${tag}`, wGeo, matFin);
        whisker.position.set(wAnchor[0], wAnchor[1], wAnchor[2]);
        headPivot.add(whisker);
        wGeo.dispose();

        // Lateral cheek frill fin
        const cAnchor = evalCreatureHeadPoint(headSpec, 0.16, sgn * 82, -0.018 * S);
        const frillPts = [[0, 0], [0.02 * S, 0.055 * S], [0.16 * S, 0.030 * S], [0.18 * S, -0.025 * S], [0.04 * S, -0.045 * S]];
        const frillGeo = makeBeveledExtrude(frillPts, 0.012 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
        const frill = makeMesh(`dragon_cheek_frill_${tag}`, frillGeo, matFin);
        frill.position.set(cAnchor[0], cAnchor[1], cAnchor[2]);
        frill.rotation.set(0.12, sgn > 0 ? 0.58 : Math.PI - 0.58, sgn * 0.18);
        headPivot.add(frill);
        frillGeo.dispose();
    }

    // Chin barbels embedded into lower jaw
    const jawAttach = face?.jawHost || headPivot;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const chinGeo = makeTaperedTube([
            [sgn * 0.032 * S, -0.020 * S, 0.18 * S],
            [sgn * 0.052 * S, -0.085 * S, 0.14 * S],
            [sgn * 0.044 * S, -0.140 * S, 0.05 * S]
        ], [0.012 * S, 0.008 * S, 0.003 * S], 8, 6);
        const chin = makeMesh(`dragon_chin_barbel_${tag}`, chinGeo, matFin);
        jawAttach.add(chin);
        chinGeo.dispose();
    }

    // Structure Knob: crestStyle ('antler_pearl' | 'horn_crown' | 'fin_crest')
    if (crestStyle === 'antler_pearl') {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hBase = evalCreatureHeadPoint(headSpec, 0.22, sgn * 34, -0.026 * S);
            const tipLen = sgn > 0 ? 1.0 : 0.84;
            const mainAntlerGeo = makeTaperedTube([
                [0, 0, 0],
                [sgn * 0.07 * S, 0.11 * S, -0.08 * S],
                [sgn * 0.14 * S, 0.22 * S, -0.22 * S],
                [sgn * 0.17 * S * tipLen, 0.31 * S * tipLen, -0.34 * S * tipLen]
            ], [0.026 * S, 0.020 * S, 0.013 * S, 0.005 * S], 12, 7);
            const mainAntler = markNamedPart(makeMesh(`dragon_antler_${tag}`, mainAntlerGeo, matHorn));
            mainAntler.position.set(hBase[0], hBase[1], hBase[2]);
            headPivot.add(mainAntler);
            mainAntlerGeo.dispose();

            const tineGeo = makeTaperedTube([
                [sgn * 0.085 * S, 0.135 * S, -0.105 * S],
                [sgn * 0.16 * S, 0.20 * S, -0.08 * S],
                [sgn * 0.21 * S, 0.26 * S, -0.09 * S]
            ], [0.015 * S, 0.010 * S, 0.004 * S], 8, 6);
            const tine = makeMesh(`dragon_antler_tine_${tag}`, tineGeo, matHorn);
            tine.position.set(hBase[0], hBase[1], hBase[2]);
            headPivot.add(tine);
            tineGeo.dispose();

            // Asymmetric brass ring coiled around left antler
            if (sgn > 0) {
                const ringGeo = new THREE.TorusGeometry(0.030 * S, 0.008 * S, 8, 16);
                const ring = makeMesh('dragon_antler_ring_l', ringGeo, matMetal);
                ring.position.set(hBase[0] + 0.11 * S, hBase[1] + 0.17 * S, hBase[2] - 0.15 * S);
                ring.rotation.set(0.65, 0.35, -0.45);
                headPivot.add(ring);
                ringGeo.dispose();
            }
        }
        // Cradled River Boss Pearl above brow
        const pAnchor = evalCreatureHeadPoint(headSpec, 0.36, 0, 0.012 * S);
        const cradleGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.056 * S, 0.022 * S], [0.036 * S, 0.042 * S], [0, 0.028 * S]
        ], 12);
        const cradle = makeMesh('dragon_pearl_cradle', cradleGeo, matMetal);
        cradle.position.set(pAnchor[0], pAnchor[1] - 0.012 * S, pAnchor[2]);
        headPivot.add(cradle);
        cradleGeo.dispose();

        const rPearl = 0.048 * S;
        const pearlGeo = makeFaceted(new THREE.OctahedronGeometry(rPearl, 1));
        const pearl = markNamedPart(makeMesh('dragon_river_pearl', pearlGeo, matGlow, false));
        pearl.position.set(pAnchor[0], pAnchor[1] + 0.056 * S, pAnchor[2]);
        headPivot.add(pearl);
        pearlGeo.dispose();
    } else if (crestStyle === 'horn_crown') {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hBase = evalCreatureHeadPoint(headSpec, 0.24, sgn * 36, -0.026 * S);
            const hornGeo = makeTaperedTube([
                [0, 0, 0],
                [sgn * 0.10 * S, 0.09 * S, -0.10 * S],
                [sgn * 0.16 * S, 0.14 * S, -0.26 * S],
                [sgn * 0.12 * S, 0.24 * S, -0.36 * S]
            ], [0.032 * S, 0.025 * S, 0.016 * S, 0.005 * S], 12, 8);
            const horn = markNamedPart(makeMesh(`dragon_crown_horn_${tag}`, hornGeo, matHorn));
            horn.position.set(hBase[0], hBase[1], hBase[2]);
            headPivot.add(horn);
            hornGeo.dispose();
        }
        const cAnchor = evalCreatureHeadPoint(headSpec, 0.34, 0, 0.008 * S);
        const crownPts = [
            [-0.085 * S, 0], [-0.072 * S, 0.078 * S], [-0.036 * S, 0.046 * S],
            [0, 0.125 * S], [0.036 * S, 0.046 * S], [0.072 * S, 0.078 * S], [0.085 * S, 0]
        ];
        const crownGeo = makeBeveledExtrude(crownPts, 0.020 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 });
        const crown = markNamedPart(makeMesh('dragon_boss_diadem', crownGeo, matMetal));
        crown.position.set(cAnchor[0], cAnchor[1] - 0.010 * S, cAnchor[2]);
        crown.rotation.x = -0.26;
        headPivot.add(crown);
        crownGeo.dispose();

        const cGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0));
        const cGem = makeMesh('dragon_diadem_gem', cGemGeo, matGlow, false);
        cGem.position.set(cAnchor[0], cAnchor[1] + 0.048 * S, cAnchor[2] + 0.008 * S);
        headPivot.add(cGem);
        cGemGeo.dispose();
    } else {
        // 'fin_crest': hydrodynamic bioluminescent aquatic crest
        const fAnchor = evalCreatureHeadPoint(headSpec, 0.26, 0, -0.014 * S);
        const crestPts = [
            [0, 0], [0.02 * S, 0.14 * S], [-0.14 * S, 0.18 * S], [-0.30 * S, 0.11 * S], [-0.24 * S, 0.01 * S]
        ];
        const crestGeo = makeBeveledExtrude(crestPts, 0.016 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 });
        const crest = markNamedPart(makeMesh('dragon_aquatic_crest', crestGeo, matFin));
        crest.position.set(fAnchor[0], fAnchor[1], fAnchor[2]);
        headPivot.add(crest);
        crestGeo.dispose();

        for (let r = 0; r < 3; r++) {
            const rayGeo = makeTaperedTube([
                [0, 0, -r * 0.045 * S],
                [0, (0.12 - r * 0.02) * S, (-0.08 - r * 0.07) * S]
            ], [0.009 * S, 0.004 * S], 6, 6);
            const ray = makeMesh(`dragon_crest_ray_${r}`, rayGeo, matGlow, false);
            ray.position.set(fAnchor[0], fAnchor[1] + 0.01 * S, fAnchor[2]);
            headPivot.add(ray);
            rayGeo.dispose();
        }
    }

    // 4. Dorsal Fin, Articulated Pectoral Wing-Fins & Pelvic Stabilizers
    buildCreatureFin('dragon_dorsal_fin', torsoSpec, matFin, {
        scale: S, placement: 'dorsal', zStart: L.halfL * 0.56, zEnd: -L.halfL * 0.56,
        finSpan: L.finSpan * 0.58, sweepBack: 0.26 * S, rayMat: matGlow, parent: bodyPivot
    });

    let finLPivot = null;
    let finRPivot = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.36, sgn * (104 * Math.PI / 180), -0.020 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-32, 32], z: [-28, 28] }
        }));
        if (side === 'l') finLPivot = finPivot; else finRPivot = finPivot;

        // Sculpted shoulder fin-root collar & leading talon spur
        const collarGeo = makeRoundedBox(0.095 * S, 0.068 * S, 0.14 * S, 0.022 * S, 2, 2.3);
        const collar = makeMesh(`dragon_pectoral_collar_${side}`, collarGeo, matBody);
        collar.position.set(sgn * 0.032 * S, 0, 0);
        finPivot.add(collar);
        collarGeo.dispose();

        const talonGeo = makeTaperedTube([
            [sgn * 0.02 * S, 0.01 * S, 0.05 * S],
            [sgn * (L.finSpan * 0.34), 0.02 * S, 0.09 * S],
            [sgn * (L.finSpan * 0.52), -0.01 * S, 0.04 * S]
        ], [0.020 * S, 0.014 * S, 0.005 * S], 8, 6);
        const talon = makeMesh(`dragon_fin_spur_${side}`, talonGeo, matHorn);
        finPivot.add(talon);
        talonGeo.dispose();

        buildCreatureFin(`dragon_pectoral_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.15 * S, zEnd: -0.15 * S,
            finSpan: L.finSpan, sweepBack: 0.24 * S, rayMat: matGlow, parent: finPivot
        });

        // Rear pelvic stabilizer fins
        const pelPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.44, sgn * (114 * Math.PI / 180), -0.016 * S);
        const pelGroup = buildCreatureFin(`dragon_pelvic_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.09 * S, zEnd: -0.09 * S,
            finSpan: L.finSpan * 0.46, sweepBack: 0.18 * S, rayMat: matBody, parent: bodyPivot
        });
        if (pelGroup) {
            pelGroup.position.set(pelPt[0], pelPt[1], pelPt[2]);
            pelGroup.rotation.z = -sgn * 0.18 + (rand() - 0.5) * 0.04;
        }
    }

    // 5. Propulsion Tail & Sweeping Caudal Fluke
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'aquatic_propulsion', name: 'dragon_tail',
        length: L.tailLen, rMid: 0.088 * S, rTip: 0.034 * S,
        boneCount: 4, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const tb of tailRes.bones) {
        registerJoint(tb, {
            role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-32, 32] }
        });
    }

    // Tail dorsal spine fins & decorative brass tail-ring for back-3/4 detail
    for (let t = 1; t <= 2; t++) {
        const tFinGeo = makeTaperedTube(
            [[0, 0.02 * S, 0], [0, (0.11 - t * 0.02) * S, -0.08 * S], [0, (0.14 - t * 0.025) * S, -0.16 * S]],
            [0.016 * S, 0.010 * S, 0.004 * S], 8, 6, { profile: 'd_trim', normalHint: [0, 1, 0] }
        );
        const tFin = makeMesh(`dragon_tail_spine_${t}`, tFinGeo, t === 1 ? matFin : matGlow);
        tailRes.bones[t].add(tFin);
        tFinGeo.dispose();
    }

    const tailRingGeo = new THREE.TorusGeometry(0.068 * S, 0.012 * S, 8, 16);
    const tailRing = makeMesh('dragon_tail_brass_ring', tailRingGeo, matMetal);
    tailRing.position.set(0, 0, -0.04 * S);
    tailRes.bones[2].add(tailRing);
    tailRingGeo.dispose();

    buildCreatureFin('dragon_caudal_fluke', null, matFin, {
        scale: S, placement: 'caudal', zStart: 0.14 * S, zEnd: -0.14 * S,
        finSpan: L.finSpan * 0.80, sweepBack: 0.30 * S, embed: 0.025 * S,
        rayMat: matGlow, parent: tailRes.tipBone
    });

    // 6. Standard Sockets & Colliders
    addSocket('head_top', headPivot, [0, L.craniumH * 0.62, L.headLen * 0.18], [0, 0, 0], {
        accepts: ['hat', 'vfx_status']
    });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.78], [0, 0, 0], {
        accepts: ['vfx_breath']
    });

    addAutoCollider(torsoMesh, { name: 'col_dragon_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(headMesh, { name: 'col_dragon_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });
    if (finLPivot) addAutoCollider(finLPivot, { name: 'col_dragon_fin_l', type: 'box', parentNode: finLPivot, layer: 'creature' });
    if (finRPivot) addAutoCollider(finRPivot, { name: 'col_dragon_fin_r', type: 'box', parentNode: finRPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            tailLength: Number(L.tailLen.toFixed(4)),
            wingSpan: Number((sMid.rx * 2 + L.finSpan * 2).toFixed(4))
        }
    });
}
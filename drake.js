// Asset: drake | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (quadruped_creature) | Hero Armored Quadruped Drake Mount
// Features: 3-zone countershaded torso, draconic articulated jaw, swept horns, digitigrade talon legs, spiked tail & tiered barding

export const meta = {
    id: 'drake',
    name: 'Ember Scale Drake',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'drake', 'dragon', 'fantasy', 'quadruped', 'reptile'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ember_crimson', options: ['ember_crimson', 'obsidian_ash', 'jade_wyrm'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.62, min: 1.42, max: 1.84, step: 0.06 },
        hornOrCrestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.45, step: 0.1 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ember War Drake',
            values: { colorway: 'ember_crimson', accentColor: '', bodyLength: 1.62, hornOrCrestScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wild Young Drake',
            values: { colorway: 'jade_wyrm', accentColor: '', bodyLength: 1.42, hornOrCrestScale: 0.65, armorTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Siege Barded Drake',
            values: { colorway: 'obsidian_ash', accentColor: '#FF9E2C', bodyLength: 1.84, hornOrCrestScale: 1.45, armorTier: 3, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Soulfire Night Drake',
            values: { colorway: 'obsidian_ash', accentColor: '#00E5FF', bodyLength: 1.68, hornOrCrestScale: 1.15, armorTier: 2, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Scout Ridge Drake',
            values: { colorway: 'jade_wyrm', accentColor: '#FF9E2C', bodyLength: 1.56, hornOrCrestScale: 1.25, armorTier: 1, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['dragon_rider_knight', 'volcanic_lair_gate', 'wyvern_saddle_rack', 'ember_breath_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof,
        makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ember_crimson', 'obsidian_ash', 'jade_wyrm'], 'ember_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.42, 1.84, 1.62);
    const hornOrCrestScale = clamp(options.hornOrCrestScale, 0.65, 1.45, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornOrCrestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        ember_crimson: {
            scales: '#8E2924',
            belly: '#D9B68C',
            horn: '#3C322C',
            leather: '#5A3A22',
            armor: '#4A515C',
            brass: '#D4A24C',
            cloth: '#7A2E35',
            eye: '#FFB300',
            ember: '#FF7A1A'
        },
        obsidian_ash: {
            scales: '#2C313A',
            belly: '#7B746C',
            horn: '#C6B9A4',
            leather: '#3E2B22',
            armor: '#7B8796',
            brass: '#C99A45',
            cloth: '#2E4663',
            eye: '#00E5FF',
            ember: '#00E5FF'
        },
        jade_wyrm: {
            scales: '#2A6347',
            belly: '#DFCFA4',
            horn: '#4A3F32',
            leather: '#664126',
            armor: '#9AA6B2',
            brass: '#DFB04C',
            cloth: '#8C3B2B',
            eye: '#FFD54F',
            ember: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ember_crimson;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.34 * S,
        chestRy: 0.36 * S,
        hipY: 0.86 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.04 * S,
        headLen: 0.54 * S,
        neckH: 0.50 * S,
        neckFwd: 0.42 * S,
        tailLen: 1.32 * S,
        crestS: hornOrCrestScale * S
    });

    const matScales = makeMat('mat_drake_scales', 'organic_skin', {
        color: pal.scales, roughness: 0.46, metalness: 0.06, microKind: 'scales', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_drake_belly', 'primary_surface', {
        color: pal.belly, roughness: 0.58, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matHorn = makeMat('mat_drake_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.52, metalness: 0.04, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_drake_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matArmor = makeMat('mat_drake_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_drake_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCloth = makeMat('mat_drake_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matDarkIron = makeMat('mat_drake_iron', 'secondary_trim', {
        color: '#2A2F38', roughness: 0.42, metalness: 0.52, hdrMetalness: 0.80
    });
    const matEmber = makeMat('mat_drake_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.08,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.28,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_drake_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#2A2322';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.fillStyle = emberHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.quadraticCurveTo(cx + r * 0.46, cy - r * 0.05, cx + r * 0.18, cy + r * 0.55);
        ctx.lineTo(cx, cy + r * 0.25);
        ctx.lineTo(cx - r * 0.18, cy + r * 0.55);
        ctx.quadraticCurveTo(cx - r * 0.46, cy - r * 0.05, cx, cy - r * 0.62);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ember_crimson;
        const g = rHex(applied.accentColor, p.ember);
        if (matByName.mat_drake_scales) matByName.mat_drake_scales.color.set(p.scales);
        if (matByName.mat_drake_belly) matByName.mat_drake_belly.color.set(p.belly);
        if (matByName.mat_drake_horn) matByName.mat_drake_horn.color.set(p.horn);
        if (matByName.mat_drake_leather) matByName.mat_drake_leather.color.set(p.leather);
        if (matByName.mat_drake_armor) matByName.mat_drake_armor.color.set(p.armor);
        if (matByName.mat_drake_brass) matByName.mat_drake_brass.color.set(p.brass);
        if (matByName.mat_drake_cloth) matByName.mat_drake_cloth.color.set(p.cloth);
        if (matByName.mat_drake_ember) {
            matByName.mat_drake_ember.color.set(g);
            setDayEmissive(matByName.mat_drake_ember, g, 0.28);
            setNightEmissive(matByName.mat_drake_ember, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.84, 0.94, 0.055 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.08,
        sternalKeel: 0.14,
        bellyFlat: 0.12,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.05, flankTuck: 0.10, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('drake_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 22, radialSeg: 18 }), matScales));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Muscular shoulder and haunch anchor pads (static on bodyPivot)
    for (const [tag, sRef, zRef, rxMul, ryMul, rzMul] of [
        ['shoulder', sFront, L.frontZ + 0.02 * S, 0.15 * S, 0.18 * S, 0.20 * S],
        ['haunch', sRear, L.rearZ - 0.02 * S, 0.16 * S, 0.19 * S, 0.22 * S]
    ]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const mGeo = makeSmoothBlob(1.0, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.2, scaleX: rxMul, scaleY: ryMul, scaleZ: rzMul, seed: side === 'l' ? 11 : 17 });
            const mMesh = makeMesh(`drake_${tag}_muscle_${side}`, mGeo, matScales);
            mMesh.position.set(sgn * (sRef.rx * 0.72), sRef.cy - sRef.ry * 0.08, zRef);
            bodyPivot.add(mMesh);
        }
    }

    // Ventral countershaded belly scutes strictly inside [-0.74 * halfL, +0.74 * halfL]
    for (let i = 0; i < 6; i++) {
        const u = i / 5;
        const zScute = -L.halfL * 0.70 + u * (L.halfL * 1.42);
        const s = torsoSpec.evalAtZ(zScute);
        const scuteW = s.rx * 1.32;
        const scuteH = L.len * 0.135;
        const scuteGeo = makeCurvedPatch(scuteW, scuteH, 0.018 * S, 1.45 / Math.max(0.25, s.rx), 0.22, { segX: 6, segY: 3, oval: 0.32 });
        const scuteMesh = makeMesh(`drake_belly_scute_${i + 1}`, scuteGeo, matBelly);
        scuteMesh.position.set(0, s.botY + 0.012 * S, zScute);
        scuteMesh.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scuteMesh);
    }

    // Dorsal spine osteoderms — strictly excluded from rider seat zone (|z - saddleZ| <= 0.18 * S)
    const dorsalZs = [0.68, 0.52, 0.36, -0.34, -0.50, -0.66];
    for (const [idx, zFrac] of dorsalZs.entries()) {
        const zSp = zFrac * L.halfL;
        if (Math.abs(zSp - L.saddleZ) <= 0.18 * S) continue;
        const s = torsoSpec.evalAtZ(zSp);
        const hSpike = (0.095 + (idx === 0 || idx === 3 ? 0.025 : 0)) * L.crestS;
        const rBase = 0.028 * S;
        const spGeo = makeLatheProfile([
            [0, 0], [rBase, 0.008 * S], [rBase * 0.72, hSpike * 0.55], [0, hSpike]
        ], 7, [0.58, 1.0, 1.45]);
        const spMesh = makeMesh(`drake_dorsal_spine_${idx + 1}`, spGeo, matHorn);
        spMesh.position.set(0, s.topY - 0.016 * S, zSp);
        spMesh.rotation.x = -0.34 + (rand() - 0.5) * 0.06;
        bodyPivot.add(spMesh);
    }

    // Sculpted draconic neck + dorsal crest + ventral throat scutes + ember glow
    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: 0.28 * S,
        craniumH: 0.24 * S,
        snoutW: 0.165 * S,
        snoutH: 0.14 * S,
        snoutDrop: 0.022 * S,
        browRidge: 0.032 * S,
        cheekboneFlare: 0.028 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matScales, {
        scale: S, name: 'drake_neck', zNeck: L.halfL * 0.82,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.54, rMid: L.chestRy * 0.40, rTip: L.chestRy * 0.30,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    for (const [idx, u] of [0.22, 0.48, 0.72].entries()) {
        const info = neckRes.evalNeckAt(u, -0.012 * S);
        const hSp = (0.092 - idx * 0.010) * L.crestS;
        const spGeo = makeLatheProfile([[0, 0], [0.024 * S, 0.006 * S], [0.014 * S, hSp * 0.6], [0, hSp]], 7, [0.52, 1.0, 1.38]);
        const spMesh = makeMesh(`drake_neck_spine_${idx + 1}`, spGeo, matHorn);
        spMesh.position.set(...info.localPos);
        spMesh.rotation.x = -0.45;
        info.bone.add(spMesh);
    }

    for (const [idx, u] of [0.24, 0.50, 0.74].entries()) {
        const tInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.006 * S);
        const plateW = tInfo.radius * 1.38;
        const plateH = 0.088 * S;
        const plateGeo = makeCurvedPatch(plateW, plateH, 0.014 * S, 1.8 / Math.max(0.10, tInfo.radius), 0.20, { segX: 6, segY: 3, oval: 0.3 });
        const plateMesh = makeMesh(`drake_throat_scute_${idx + 1}`, plateGeo, matBelly);
        plateMesh.position.set(...tInfo.localPos);
        plateMesh.rotation.x = tInfo.rotX;
        tInfo.bone.add(plateMesh);
    }

    // Localized glowing ember gill/throat core on mid-neck flanks
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gInfo = neckRes.evalNeckSurfaceAt(0.45, sgn * Math.PI * 0.64, -0.004 * S);
        const gillGeo = makeRoundedBox(0.016 * S, 0.022 * S, 0.085 * S, 0.006 * S, 1, 2.3);
        const gillMesh = makeMesh(`drake_throat_ember_${side}`, gillGeo, matEmber);
        gillMesh.position.set(...gInfo.localPos);
        gillMesh.rotation.x = gInfo.rotX * 0.5;
        gInfo.bone.add(gillMesh);
    }

    // Articulated head & jaw
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('drake_head', makeCreatureHeadLoft(headSpec), matScales));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matScales, trim: matHorn, horn: matHorn, nostril: matDarkIron, trimDark: matDarkIron, teeth: matHorn, gum: matDarkIron
    }, {
        faceHost: headOffset, archetypeRole: 'draconic', irisColor: pal.eye, pupilShape: 'slit',
        browFierceness: 0.78, hasArticulatedJaw: true, jawOpenRatio: 0.12, fangPairs: 3, attachCorrectives: true
    });

    // Primary swept-back horns (with asymmetric right battle-chip + left brass horn-ring)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hRoot = evalCreatureHeadPoint(headSpec, 0.18, sgn * 36, -0.016 * S);
        const isChipped = side === 'r';
        const lenMul = (isChipped ? 0.80 : 1.0) * L.crestS;
        const hornPts = [
            hRoot,
            [hRoot[0] + sgn * 0.08 * lenMul, hRoot[1] + 0.10 * lenMul, hRoot[2] - 0.14 * lenMul],
            [hRoot[0] + sgn * 0.13 * lenMul, hRoot[1] + 0.16 * lenMul, hRoot[2] - 0.30 * lenMul],
            [hRoot[0] + sgn * 0.11 * lenMul, hRoot[1] + 0.13 * lenMul, hRoot[2] - 0.42 * lenMul]
        ];
        const hornRadii = [0.042 * S, 0.032 * S, 0.018 * S, isChipped ? 0.011 * S : 0.004 * S];
        const hornGeo = makeTaperedTube(hornPts, hornRadii, 12, 8);
        headOffset.add(markNamedPart(makeMesh(`drake_horn_${side}`, hornGeo, matHorn)));

        if (side === 'l') {
            const bandGeo = makeLatheProfile([[0.030 * S, -0.012 * S], [0.042 * S, -0.012 * S], [0.042 * S, 0.012 * S], [0.030 * S, 0.012 * S]], 10);
            const bandMesh = makeMesh('drake_horn_ring_l', bandGeo, matBrass);
            bandMesh.position.set(
                hRoot[0] + 0.045 * lenMul,
                hRoot[1] + 0.056 * lenMul,
                hRoot[2] - 0.080 * lenMul
            );
            bandMesh.rotation.set(0.95, 0.35, -0.35);
            headOffset.add(bandMesh);
        }

        // Cheek frill horn
        const cRoot = evalCreatureHeadPoint(headSpec, 0.22, sgn * 84, -0.012 * S);
        const cPts = [
            cRoot,
            [cRoot[0] + sgn * 0.06 * L.crestS, cRoot[1] - 0.015 * L.crestS, cRoot[2] - 0.09 * L.crestS],
            [cRoot[0] + sgn * 0.09 * L.crestS, cRoot[1] - 0.025 * L.crestS, cRoot[2] - 0.17 * L.crestS]
        ];
        headOffset.add(makeMesh(`drake_cheek_horn_${side}`, makeTaperedTube(cPts, [0.022 * S, 0.013 * S, 0.003 * S], 8, 6), matHorn));
    }

    // Nasal horn
    const nosePt = evalCreatureHeadPoint(headSpec, 0.72, 0, -0.012 * S);
    const noseHornGeo = makeLatheProfile([[0, 0], [0.022 * S, 0.006 * S], [0.012 * S, 0.045 * L.crestS], [0, 0.072 * L.crestS]], 7, [0.62, 1.0, 1.28]);
    const noseHorn = makeMesh('drake_nasal_horn', noseHornGeo, matHorn);
    noseHorn.position.set(...nosePt);
    noseHorn.rotation.x = -0.35;
    headOffset.add(noseHorn);

    // Armored chamfron & glowing brow rune (tier >= 2)
    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.22, tEnd: 0.74, clearance: 0.012 * S, spanAngleDeg: 70, thickness: 0.016 * S, crestHeight: 0.014 * S
        });
        headOffset.add(markNamedPart(makeMesh('drake_chamfron', chamfronGeo, matArmor)));
    }
    const browPt = evalCreatureHeadPoint(headSpec, 0.34, 0, armorTier >= 2 ? 0.048 * S : 0.010 * S);
    const browGem = makeMesh('drake_brow_ember', makeRoundedBox(0.032 * S, 0.028 * S, 0.038 * S, 0.008 * S, 1, 2.3), matEmber);
    browGem.position.set(...browPt);
    headOffset.add(browGem);

    // 4 digitigrade muscular quadruped legs with reptile talons
    const deg = Math.PI / 180;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 12 : -20;
        const lowerX = isFront ? -16 : 42;
        const ankleX = isFront ? 4 : -22;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.058 * S) / Math.max(0.6, cosSum);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matScales, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.125 : 0.135) * S,
                chubbyFlare: 0.20,
                rJoint: 0.082 * S,
                rEnd: 0.062 * S,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.74), originY, zPos],
                restAngleXDeg: restX,
                lowerBendXDeg: lowerX,
                ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'reptile_talon', {
                primary: matScales, claw: matHorn, pad: matDarkIron
            }, { scale: S * 1.12 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (armorTier >= 3) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.78,
                    clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.008 * S, radialSeg: 10
                });
                leg.lowerAttachFrame.add(makeMesh(`drake_greave_${prefix}${side}`, greaveGeo, matArmor));
            }
        }
    }

    // Powerful spiked draconic tail + bladed tail club on tipBone
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matScales, {
        scale: S, style: 'terrestrial', name: 'drake_tail',
        zAttach: -L.halfL * 0.80, length: L.tailLen, droopY: -0.10 * S,
        rBase: 0.155 * S, rMid: 0.095 * S, rTip: 0.038 * S,
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const [bIdx, b] of tailRes.bones.entries()) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 28], y: [-40, 40] } });
        if (bIdx < 2) {
            const hTailSp = (0.078 - bIdx * 0.016) * L.crestS;
            const tsGeo = makeLatheProfile([[0, 0], [0.020 * S, 0.006 * S], [0.012 * S, hTailSp * 0.6], [0, hTailSp]], 7, [0.52, 1.0, 1.35]);
            const tsMesh = makeMesh(`drake_tail_spine_${bIdx + 1}`, tsGeo, matHorn);
            tsMesh.position.set(0, (0.095 - bIdx * 0.025) * S, -0.18 * S);
            tsMesh.rotation.x = -0.45;
            b.add(tsMesh);
        }
    }
    const tailClubGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0.03 * S], [0.068 * S, 0.12 * S], [0.046 * S, 0.22 * S], [0, 0.28 * S]
    ], 8, [1.25, 1.0, 0.68]);
    const tailClub = markNamedPart(makeMesh('drake_tail_club', tailClubGeo, matHorn));
    tailClub.rotation.x = -Math.PI * 0.5;
    tailRes.tipBone.add(tailClub);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fGeo = makeLatheProfile([[0, 0], [0.016 * S, 0.01 * S], [0.009 * S, 0.07 * L.crestS], [0, 0.11 * L.crestS]], 6);
        const fMesh = makeMesh(`drake_tail_fluke_${side}`, fGeo, matHorn);
        fMesh.position.set(sgn * 0.052 * S, 0, -0.12 * S);
        fMesh.rotation.set(-0.35, 0, -sgn * 1.18);
        tailRes.tipBone.add(fMesh);
    }

    // Tiered saddle, expedition tack, barding & decals
    if (armorTier >= 1) {
        const saddlePadGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.24 * S, L.saddleZ + 0.22 * S, {
            thickness: 0.024 * S, clearance: 0.008 * S, spanAngleDeg: 114
        });
        bodyPivot.add(markNamedPart(makeMesh('drake_saddle_pad', saddlePadGeo, matLeather)));

        // Saddle pommel (front) & cantle (rear) safely outside |z - saddleZ| <= 0.17 * S
        const sPom = torsoSpec.evalAtZ(L.saddleZ + 0.20 * S);
        const pommel = makeMesh('drake_saddle_pommel', makeRoundedBox(0.24 * S, 0.11 * S, 0.065 * S, 0.022 * S, 2, 2.4, 0.76), matLeather);
        pommel.position.set(0, sPom.topY + 0.045 * S, L.saddleZ + 0.20 * S);
        pommel.rotation.x = -0.18;
        bodyPivot.add(pommel);

        const sCan = torsoSpec.evalAtZ(L.saddleZ - 0.21 * S);
        const cantle = makeMesh('drake_saddle_cantle', makeRoundedBox(0.28 * S, 0.13 * S, 0.07 * S, 0.024 * S, 2, 2.4, 0.82), matLeather);
        cantle.position.set(0, sCan.topY + 0.055 * S, L.saddleZ - 0.21 * S);
        cantle.rotation.x = 0.24;
        bodyPivot.add(cantle);

        const cantleTrim = makeMesh('drake_cantle_trim', makeRoundedBox(0.24 * S, 0.024 * S, 0.032 * S, 0.008 * S, 1, 2.3), matBrass);
        cantleTrim.position.set(0, sCan.topY + 0.105 * S, L.saddleZ - 0.225 * S);
        bodyPivot.add(cantleTrim);

        // Hero Asymmetry: right-flank expedition bedroll + left-flank satchel
        buildSaddleBedroll('drake_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.25 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        const bagFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.23 * S, Math.PI * 0.56, 0.042 * S);
        const satchel = markNamedPart(makeMesh('drake_satchel_l', makeRoundedBox(0.10 * S, 0.16 * S, 0.22 * S, 0.022 * S, 2, 2.4), matLeather));
        satchel.position.set(...bagFrame.pos);
        satchel.rotation.set(...bagFrame.rotLongitudinal);
        bodyPivot.add(satchel);
        mountSurfaceDecal('drake_satchel_emblem', satchel, matCrestDecal, [0.095 * S, 0.095 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: satchel
        });
    }

    if (armorTier >= 2) {
        // Front chest peytral breastplate + heraldic crest badge
        const sChest = torsoSpec.evalAtZ(L.halfL * 0.72);
        const peytralGeo = makeCurvedPatch(sChest.rx * 1.48, sChest.ry * 0.92, 0.024 * S, 1.8 / Math.max(0.25, sChest.rx), 0.35, { segX: 8, segY: 4, oval: 0.35 });
        const peytral = markNamedPart(makeMesh('drake_chest_peytral', peytralGeo, matArmor));
        peytral.position.set(0, sChest.cy - 0.04 * S, L.halfL * 0.84);
        peytral.rotation.x = 0.28;
        bodyPivot.add(peytral);

        const badgeGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.026 * S, 0.012 * S, 2, 2.5);
        const badgeMesh = makeMesh('drake_chest_badge', badgeGeo, matBrass);
        badgeMesh.position.set(0, sChest.cy - 0.045 * S, L.halfL * 0.875);
        badgeMesh.rotation.x = 0.28;
        bodyPivot.add(badgeMesh);
        mountSurfaceDecal('drake_chest_emblem', badgeMesh, matCrestDecal, [0.115 * S, 0.115 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: badgeMesh
        });
    }

    if (armorTier >= 3) {
        // Heavy flank barding plates + armored crupper
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const bFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ - 0.06 * S, sgn * Math.PI * 0.44, 0.018 * S);
            const bPlate = makeMesh(`drake_flank_barding_${side}`, makeRoundedBox(0.032 * S, 0.24 * S, 0.34 * S, 0.012 * S, 2, 2.3), matArmor);
            bPlate.position.set(...bFrame.pos);
            bPlate.rotation.set(...bFrame.rotLongitudinal);
            bodyPivot.add(bPlate);

            const trimBar = makeMesh(`drake_flank_trim_${side}`, makeRoundedBox(0.038 * S, 0.028 * S, 0.30 * S, 0.008 * S, 1, 2.2), matBrass);
            trimBar.position.set(bFrame.pos[0] + sgn * 0.008 * S, bFrame.pos[1] - 0.07 * S, bFrame.pos[2]);
            trimBar.rotation.set(...bFrame.rotLongitudinal);
            bodyPivot.add(trimBar);
        }
        const crupperGeo = makeConformedSaddlePad(torsoSpec, L.rearZ - 0.16 * S, L.rearZ + 0.14 * S, {
            thickness: 0.022 * S, clearance: 0.012 * S, spanAngleDeg: 108
        });
        bodyPivot.add(markNamedPart(makeMesh('drake_crupper_plate', crupperGeo, matArmor)));
    }

    // Mandatory mount sockets & swinging stirrup pivots
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, armorTier >= 1 ? 0.036 * S : 0.016 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.024 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.05 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        if (armorTier >= 1) {
            const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.018 * S, 0.28 * S, 0.034 * S, 0.006 * S, 1, 2.3), matLeather);
            strap.position.set(0, -0.14 * S, 0);
            stPivot.add(strap);
            const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.028 * S, 0.095 * S, 0.088 * S, 0.010 * S, 1, 2.5), matBrass);
            iron.position.set(0, -0.31 * S, 0);
            stPivot.add(iron);
        }
        addSocket(`stirrup_${side}`, stPivot, [0, -0.35 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.095 * S, -0.045 * S, L.headLen * 0.68], [0, 0, 0], { accepts: ['reins_anchor'] });
    }

    const headTopPt = evalCreatureHeadPoint(headSpec, 0.26, 0, 0.055 * S);
    addSocket('head_top', headOffset, headTopPt, [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthParent = (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : headOffset;
    const mouthAnchor = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.05 * S, L.headLen * 0.82];
    addSocket('mouth_fx', mouthParent, mouthAnchor, [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddlebag_l', bodyPivot, torsoSpec.evalSurfaceAt(L.saddleZ - 0.23 * S, Math.PI * 0.56, 0.05 * S), [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_drake_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - 0.06 * S).toFixed(4)),
            frontLegLength: Number((L.hipY - 0.06 * S).toFixed(4)),
            rearLegLength: Number((L.hipY - 0.06 * S).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.35 * S).toFixed(4))
        }
    });
}
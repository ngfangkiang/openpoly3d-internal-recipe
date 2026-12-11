// Asset: giant_owl_mount | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2C avian flyer) | Rig: aquatic_flyer | Pivot: center (locked)

export const meta = {
    id: 'giant_owl_mount',
    name: 'Giant Owl Mount',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_mount', 'saddle_seat', 'avian_wings', 'lantern_light'],
    sceneTags: ['owl', 'mount', 'flying', 'avian', 'fantasy', 'saddle', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tawny_woodland', options: ['tawny_woodland', 'snowy_tundra', 'astral_nocturne'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 3.4, min: 2.7, max: 4.1, step: 0.1 },
        bodyLength: { type: 'number', group: 'proportion', default: 1.55, min: 1.35, max: 1.80, step: 0.05 },
        gearLoadout: { type: 'select', group: 'structure', default: 'royal_scout', options: ['royal_scout', 'armored_war', 'wild_unarmored'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Woodland Royal Scout', values: { colorway: 'tawny_woodland', accentColor: '', wingSpan: 3.4, bodyLength: 1.55, gearLoadout: 'royal_scout', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Snowy Wildling', values: { colorway: 'snowy_tundra', accentColor: '', wingSpan: 2.7, bodyLength: 1.35, gearLoadout: 'wild_unarmored', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Astral War Owl', values: { colorway: 'astral_nocturne', accentColor: '#FF9E2C', wingSpan: 4.1, bodyLength: 1.80, gearLoadout: 'armored_war', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Nocturnal Lantern Flight', values: { colorway: 'astral_nocturne', accentColor: '#00E5FF', wingSpan: 3.5, bodyLength: 1.55, gearLoadout: 'royal_scout', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tundra Vanguard', values: { colorway: 'snowy_tundra', accentColor: '#FF3B6B', wingSpan: 3.8, bodyLength: 1.65, gearLoadout: 'armored_war', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['elven_sky_rider', 'gryphon_war_mount', 'wooden_sky_perch', 'arcane_lantern_charm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeFaceted, makeBeveledExtrude,
        createCreatureTorsoSpec, buildCreatureNeck, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, makeConformedHeadArmor, makeBackMountWingChain, buildAvianWingPlumage,
        makeFeatherGeo, buildCreatureTail, makeConformedSaddlePad, buildSaddleBedroll, makeSculptedPawOrHoof,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tawny_woodland', 'snowy_tundra', 'astral_nocturne'], 'tawny_woodland');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 2.7, 4.1, 3.4);
    const bodyLength = clamp(options.bodyLength, 1.35, 1.80, 1.55);
    const gearLoadout = pick(options.gearLoadout, ['royal_scout', 'armored_war', 'wild_unarmored'], 'royal_scout');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, bodyLength, gearLoadout, nightMode, scale: S });

    const PALETTES = {
        tawny_woodland: {
            feather: '#7D5438',
            primary: '#9C6D49',
            cream: '#F2E5CE',
            darkTip: '#3D281C',
            cloth: '#3B8C5A',
            leather: '#5A3A22',
            brass: '#D4A24C',
            beak: '#D6A64E',
            glow: '#FF9E2C'
        },
        snowy_tundra: {
            feather: '#E6EEF5',
            primary: '#F5F9FC',
            cream: '#FFFFFF',
            darkTip: '#5B6775',
            cloth: '#2F6FD6',
            leather: '#523B2B',
            brass: '#C9D3DC',
            beak: '#4A4E57',
            glow: '#00E5FF'
        },
        astral_nocturne: {
            feather: '#363257',
            primary: '#4E477A',
            cream: '#D8D4EB',
            darkTip: '#1C1930',
            cloth: '#8C2F5A',
            leather: '#3B2B36',
            brass: '#D9AE59',
            beak: '#C99C4A',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tawny_woodland;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasSaddle = gearLoadout !== 'wild_unarmored';
    const hasArmor = gearLoadout === 'armored_war';
    const hasTravelGear = gearLoadout === 'royal_scout' || gearLoadout === 'armored_war';

    const halfArmSpan = Math.max(0.85, (wingSpan * 0.5) - 0.34) * S;
    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.43 * S,
        chestRy: 0.41 * S,
        headLen: 0.48 * S,
        craniumW: 0.46 * S,
        craniumH: 0.40 * S,
        wingSpan: wingSpan * S,
        humerusLen: halfArmSpan * 0.34,
        radiusLen: halfArmSpan * 0.36,
        manusLen: halfArmSpan * 0.30,
        tailLen: 0.34 * S,
        bodyPitchRad: -0.24,
        hasSaddle,
        hasArmor,
        hasTravelGear
    });

    const matFeathers = makeMat('mat_owl_feather', 'organic_skin', {
        color: pal.feather, roughness: 0.78, metalness: 0.02, aoMode: 'warm'
    });
    const matPrimary = makeMat('mat_owl_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.75, metalness: 0.02, aoMode: 'warm'
    });
    const matCream = makeMat('mat_owl_cream', 'secondary_trim', {
        color: pal.cream, roughness: 0.82, metalness: 0.01, aoMode: 'warm'
    });
    const matDarkTip = makeMat('mat_owl_dark_tip', 'secondary_trim', {
        color: pal.darkTip, roughness: 0.72, metalness: 0.03
    });
    const matBeak = makeMat('mat_owl_beak', 'organic_skin', {
        color: pal.beak, roughness: 0.42, metalness: 0.06, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_owl_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_owl_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_owl_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_owl_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.84
    });
    const matGlow = makeMat('mat_owl_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('decal_owl_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#2B221C';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.52, Math.PI * 0.15, Math.PI * 1.85);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.46);
        ctx.lineTo(cx + r * 0.26, cy + r * 0.24);
        ctx.lineTo(cx, cy + r * 0.08);
        ctx.lineTo(cx - r * 0.26, cy + r * 0.24);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.45, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tawny_woodland;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_owl_feather) matByName.mat_owl_feather.color.set(p.feather);
        if (matByName.mat_owl_primary) matByName.mat_owl_primary.color.set(p.primary);
        if (matByName.mat_owl_cream) matByName.mat_owl_cream.color.set(p.cream);
        if (matByName.mat_owl_dark_tip) matByName.mat_owl_dark_tip.color.set(p.darkTip);
        if (matByName.mat_owl_beak) matByName.mat_owl_beak.color.set(p.beak);
        if (matByName.mat_owl_leather) matByName.mat_owl_leather.color.set(p.leather);
        if (matByName.mat_owl_cloth) matByName.mat_owl_cloth.color.set(p.cloth);
        if (matByName.mat_owl_brass) matByName.mat_owl_brass.color.set(p.brass);
        if (matByName.mat_owl_glow) {
            matByName.mat_owl_glow.color.set(g);
            setDayEmissive(matByName.mat_owl_glow, g, 0.40);
            setNightEmissive(matByName.mat_owl_glow, g, 1.75);
        }
    });

    // 1. Root & Avian Pitched Body Offset
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-28, 28] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [L.bodyPitchRad, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.76, 0.56, 0.04 * S, {
        dorsalRidge: 0.05, sternalKeel: 0.18
    });
    const torsoMesh = markNamedPart(makeMesh('owl_torso', torsoSpec.makeTorsoGeo(), matFeathers));
    bodyOffset.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.35);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.45);

    // Cream breast countershading + layered chest plumage tufts
    const breastGeo = makeCurvedPatch(sFront.rx * 1.48, L.len * 0.58, 0.016 * S, 1 / (sFront.rx * 1.04), 0.35 / S, { oval: 0.88 });
    const breastMesh = makeMesh('owl_breast_patch', breastGeo, matCream);
    breastMesh.rotation.x = Math.PI * 0.52;
    breastMesh.position.set(0, sFront.botY + 0.012 * S, L.halfL * 0.16);
    bodyOffset.add(breastMesh);
    breastGeo.dispose();

    for (let row = 0; row < 2; row++) {
        const zRow = L.halfL * (0.48 - row * 0.24);
        const count = row === 0 ? 5 : 4;
        for (let i = 0; i < count; i++) {
            const frac = (i / (count - 1)) - 0.5;
            const ang = Math.PI + frac * 1.15;
            const pt = torsoSpec.evalSurfaceAt(zRow, ang, -0.008 * S);
            const fGeo = makeFeatherGeo(0.22 * S, 0.095 * S, 0.018 * S, { droop: 0.02 * S, side: frac >= 0 ? 'l' : 'r' });
            const tuft = makeMesh(`owl_chest_tuft_${row}_${i}`, fGeo, (i + row) % 2 === 0 ? matCream : matPrimary);
            tuft.position.set(pt[0], pt[1], pt[2]);
            tuft.rotation.set(0.32, Math.PI + frac * 0.35, frac * 0.22);
            bodyOffset.add(tuft);
            fGeo.dispose();
        }
    }

    // 2. Plush Owl Neck & Head with Facial Discs + Horned Ear Tufts
    const neck = buildCreatureNeck(torsoSpec, bodyOffset, matFeathers, {
        scale: S,
        zNeck: L.halfL * 0.80,
        embedChest: 0.08 * S,
        embedHead: 0.05 * S,
        neckH: 0.24 * S,
        neckFwd: 0.13 * S,
        rBase: 0.25 * S,
        rMid: 0.23 * S,
        rTip: 0.21 * S,
        aspect: 1.04,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        boneCount: 2,
        name: 'owl_neck',
        pivotName: 'neck_pivot',
        bonePrefix: 'neck'
    });
    markNamedPart(neck.neckPivot);
    for (const b of neck.bones) {
        registerJoint(b, { role: 'neck_flex', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-22, 22], y: [-45, 45] } });
    }

    // Radial neck ruff feathers
    const ruffCount = 10;
    for (let i = 0; i < ruffCount; i++) {
        const ang = (i / ruffCount) * Math.PI * 2;
        const surf = neck.evalNeckSurfaceAt(0.32, ang, -0.010 * S);
        const fGeo = makeFeatherGeo(0.20 * S, 0.092 * S, 0.018 * S, { droop: 0.025 * S, side: Math.sin(ang) >= 0 ? 'l' : 'r' });
        const ruff = makeMesh(`owl_neck_ruff_${i}`, fGeo, i % 2 === 0 ? matPrimary : matCream);
        ruff.position.set(surf.localPos[0], surf.localPos[1], surf.localPos[2]);
        ruff.rotation.set(0.45 + (rand() - 0.5) * 0.06, Math.atan2(surf.surfaceNormal[0], surf.surfaceNormal[2]), 0);
        surf.bone.add(ruff);
        fGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neck.tipBone, neck.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 28], y: [-75, 75], z: [-25, 25] }
    }));
    const headSpec = {
        headProfile: 'avian_raptor',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.13 * S,
        snoutH: 0.11 * S,
        snoutDrop: 0.06 * S,
        browRidge: 0.12
    };
    const headMesh = markNamedPart(makeMesh('owl_head', makeCreatureHeadLoft(headSpec), matFeathers));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matFeathers, trim: matCream, horn: matBeak
    }, {
        archetypeRole: 'avian_raptor',
        irisColor: glowHex,
        pupilShape: 'round',
        eyeRadius: 0.064 * S
    });

    // Iconic Owl Heart-Shaped Facial Discs & Horned Ear Tufts
    const discPts = [
        [0, -0.105 * S], [0.065 * S, -0.095 * S], [0.112 * S, -0.042 * S],
        [0.118 * S, 0.032 * S], [0.082 * S, 0.095 * S], [0.015 * S, 0.108 * S],
        [-0.032 * S, 0.068 * S], [-0.036 * S, -0.025 * S]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const discPtsSide = discPts.map(([x, y]) => [x * sgn, y]);
        if (sgn < 0) discPtsSide.reverse();
        const discGeo = makeBeveledExtrude(discPtsSide, 0.024 * S, 0.008 * S, { cornerRadius: 0.022 * S, bevelSegments: 2 });
        const discMesh = makeMesh(`owl_facial_disc_${side}`, discGeo, matCream);
        const dp = evalCreatureHeadPoint(headSpec, 0.56, sgn * 32, -0.012 * S);
        discMesh.position.set(dp[0], dp[1] + 0.006 * S, dp[2] - 0.006 * S);
        discMesh.rotation.set(-0.08, sgn * 0.42, sgn * 0.08);
        headPivot.add(discMesh);
        discGeo.dispose();

        // Brow rim accent curving over each facial disc
        const rimGeo = makeTaperedTube([
            [sgn * 0.02 * S, 0.08 * S, 0.21 * S],
            [sgn * 0.14 * S, 0.12 * S, 0.18 * S],
            [sgn * 0.21 * S, 0.05 * S, 0.12 * S]
        ], [0.018 * S, 0.022 * S, 0.014 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
        headPivot.add(makeMesh(`owl_brow_rim_${side}`, rimGeo, matDarkTip));
        rimGeo.dispose();

        // Swept horned-owl ear tufts (plumicorns)
        const earBase = evalCreatureHeadPoint(headSpec, 0.36, sgn * 48, -0.022 * S);
        for (let t = 0; t < 2; t++) {
            const lenT = (0.24 - t * 0.05) * S;
            const eGeo = makeFeatherGeo(lenT, 0.052 * S, 0.016 * S, { droop: -0.025 * S, curveX: sgn * 0.03 * S, side });
            const earTuft = makeMesh(`owl_ear_tuft_${side}_${t}`, eGeo, t === 0 ? matDarkTip : matPrimary);
            earTuft.position.set(earBase[0] - sgn * t * 0.014 * S, earBase[1] - t * 0.010 * S, earBase[2] - t * 0.015 * S);
            earTuft.rotation.set(-0.88 - t * 0.14, Math.PI - sgn * (0.48 + t * 0.12), sgn * 0.18);
            headPivot.add(earTuft);
            eGeo.dispose();
        }
    }

    // Optional Armored War Owl Brow Diadem
    if (L.hasArmor) {
        const helmGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.14, tEnd: 0.58, spanAngleDeg: 106, thickness: 0.020 * S, clearance: 0.010 * S, crestHeight: 0.030 * S
        });
        headPivot.add(markNamedPart(makeMesh('owl_brow_diadem', helmGeo, matBrass)));
        helmGeo.dispose();

        const browGem = makeMesh('owl_brow_gem', makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)), matGlow, false);
        const gemPt = evalCreatureHeadPoint(headSpec, 0.52, 0, 0.028 * S);
        browGem.position.set(gemPt[0], gemPt[1] + 0.032 * S, gemPt[2]);
        browGem.scale.set(0.85, 1.25, 0.65);
        headPivot.add(browGem);
    }

    // 3. 3-Stage Z-Fold Avian Wings (makeBackMountWingChain + buildAvianWingPlumage)
    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapPt = torsoSpec.evalSurfaceAt(L.halfL * 0.34, sgn * (62 * Math.PI / 180), -0.03 * S);
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            scapulaPos: scapPt,
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: 0.06
        });
        wingChains[side] = chain;
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);

        buildAvianWingPlumage(chain, {
            primary: matPrimary,
            covert: matFeathers,
            tip: matDarkTip,
            frame: matCream
        }, {
            scale: S,
            style: 'avian_organic',
            scapularCount: 4,
            secondaryCount: 7,
            primaryCount: 8,
            chordScale: 1.08
        });

        if (L.hasArmor) {
            const pGeo = makeCurvedPatch(0.26 * S, 0.22 * S, 0.018 * S, 1.6 / S, 0.8 / S, { oval: 0.78 });
            const pauldron = makeMesh(`owl_wing_pauldron_${side}`, pGeo, matBrass);
            pauldron.position.set(sgn * 0.10 * S, 0.065 * S, 0.03 * S);
            pauldron.rotation.set(-Math.PI * 0.42, sgn * 0.25, -sgn * 0.22);
            chain.shoulderHost.add(pauldron);
            pGeo.dispose();
        }
    }

    // 4. Broad Rounded Owl Tail Fan (buildCreatureTail + Layered Rectrices)
    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matFeathers, {
        scale: S,
        style: 'terrestrial',
        name: 'owl_tail_base',
        length: L.tailLen,
        rBase: 0.15 * S,
        rMid: 0.11 * S,
        rTip: 0.055 * S,
        boneCount: 2,
        bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_rudder', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-28, 22], y: [-24, 24] } });
    }

    const tailFanCount = 7;
    for (let i = 0; i < tailFanCount; i++) {
        const frac = (i / (tailFanCount - 1)) - 0.5;
        const lenF = (0.58 - Math.abs(frac) * 0.12) * S;
        const fGeo = makeFeatherGeo(lenF, 0.13 * S, 0.016 * S, { droop: 0.02 * S, side: frac >= 0 ? 'l' : 'r' });
        const rectrix = makeMesh(`owl_tail_feather_${i}`, fGeo, i % 2 === 0 ? matPrimary : matDarkTip);
        rectrix.position.set(frac * 0.07 * S, -Math.abs(frac) * 0.012 * S, 0.04 * S);
        rectrix.rotation.set(0.06, Math.PI + frac * 0.92, -frac * 0.08);
        tailRes.tipBone.add(rectrix);
        fGeo.dispose();
    }

    // Upper tail coverts on base tail bone
    for (let i = 0; i < 3; i++) {
        const frac = (i - 1) * 0.5;
        const cGeo = makeFeatherGeo(0.28 * S, 0.11 * S, 0.018 * S, { droop: 0.018 * S, side: frac >= 0 ? 'l' : 'r' });
        const covert = makeMesh(`owl_tail_covert_${i}`, cGeo, matFeathers);
        covert.position.set(frac * 0.08 * S, 0.055 * S, -0.02 * S);
        covert.rotation.set(0.10, Math.PI + frac * 0.45, 0);
        tailRes.bones[0].add(covert);
        cGeo.dispose();
    }

    // 5. Tucked Feathered Flight Legs & Mighty Talons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.24, sgn * (142 * Math.PI / 180), -0.03 * S);
        const legPivot = markNamedPart(makeBonePivot(`leg_${side}_pivot`, bodyOffset, hipPt, {
            role: 'flight_talon', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-40, 45], z: [-18, 18] }
        }));
        const legOffset = makeOffsetGroup(legPivot, `leg_${side}_offset`, { rot: [0.42, 0, -sgn * 0.10], pos: [0, 0, 0] });

        const thighGeo = makeTaperedTube([
            [0, 0.03 * S, 0],
            [sgn * 0.02 * S, -0.14 * S, -0.03 * S],
            [sgn * 0.01 * S, -0.27 * S, 0.02 * S]
        ], [0.11 * S, 0.082 * S, 0.052 * S], 10, 8);
        legOffset.add(makeMesh(`owl_thigh_${side}`, thighGeo, matCream));
        thighGeo.dispose();

        const talon = makeSculptedPawOrHoof(`owl_talon_${side}`, 'reptile_talon', {
            primary: matBeak, claw: matIron, pad: matLeather
        }, { scale: 1.05 * S });
        talon.position.set(sgn * 0.01 * S, -0.28 * S, 0.03 * S);
        talon.rotation.set(0.55, 0, 0);
        legOffset.add(talon);

        // Asymmetric falconry brass anklet band on left leg
        if (side === 'l' && L.hasSaddle) {
            const bandGeo = new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 14);
            const band = makeMesh('owl_leg_band_l', bandGeo, matBrass);
            band.position.set(0.01 * S, -0.22 * S, 0.005 * S);
            band.rotation.x = Math.PI * 0.5;
            legOffset.add(band);
        }
    }

    // 6. Riding Saddle, Harness Straps, Crest Medallion & Asymmetric Gear
    let saddleSeatPos = [0, sMid.topY + 0.06 * S, 0.04 * S];
    if (L.hasSaddle) {
        const padGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.36, L.halfL * 0.34, {
            spanAngleDeg: 112, thickness: 0.026 * S, clearance: 0.008 * S
        });
        bodyOffset.add(markNamedPart(makeMesh('owl_saddle_blanket', padGeo, matCloth)));
        padGeo.dispose();

        const seatBaseY = sMid.topY + 0.022 * S;
        const seatGeo = makeRoundedBox(0.42 * S, 0.095 * S, 0.48 * S, 0.032 * S, 3);
        const seatMesh = markNamedPart(makeMesh('owl_saddle_seat', seatGeo, matLeather));
        seatMesh.position.set(0, seatBaseY + 0.03 * S, 0.0 * S);
        bodyOffset.add(seatMesh);
        seatGeo.dispose();

        // High curved cantle (backrest) + front pommel arch
        const cantleGeo = makeRoundedBox(0.38 * S, 0.18 * S, 0.085 * S, 0.026 * S, { segments: 3, taper: 0.86 });
        const cantle = makeMesh('owl_saddle_cantle', cantleGeo, matLeather);
        cantle.position.set(0, seatBaseY + 0.13 * S, -0.21 * S);
        cantle.rotation.x = -0.24;
        bodyOffset.add(cantle);
        cantleGeo.dispose();

        const cantleTrimGeo = makeTaperedTube([
            [-0.17 * S, 0.06 * S, 0], [0, 0.10 * S, -0.015 * S], [0.17 * S, 0.06 * S, 0]
        ], [0.016 * S, 0.020 * S, 0.016 * S], 10, 6);
        const cantleTrim = makeMesh('owl_cantle_trim', cantleTrimGeo, matBrass);
        cantleTrim.position.set(0, seatBaseY + 0.14 * S, -0.22 * S);
        bodyOffset.add(cantleTrim);
        cantleTrimGeo.dispose();

        mountSurfaceDecal('owl_cantle_crest_decal', cantle, crestDecalMat, [0.11 * S, 0.11 * S], {
            face: '-z', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto', parent: bodyOffset
        });

        const pommelGeo = makeRoundedBox(0.30 * S, 0.14 * S, 0.085 * S, 0.024 * S, { segments: 3, taper: 0.78 });
        const pommel = makeMesh('owl_saddle_pommel', pommelGeo, matLeather);
        pommel.position.set(0, seatBaseY + 0.11 * S, 0.22 * S);
        pommel.rotation.x = 0.22;
        bodyOffset.add(pommel);
        pommelGeo.dispose();

        const pommelKnob = makeMesh('owl_pommel_finial', makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)), matBrass);
        pommelKnob.position.set(0, seatBaseY + 0.19 * S, 0.24 * S);
        bodyOffset.add(pommelKnob);

        // Chest girth & breastplate harness straps
        const girthPts = [];
        for (let i = 0; i <= 14; i++) {
            const ang = (-135 + (i / 14) * 270) * (Math.PI / 180);
            girthPts.push(torsoSpec.evalSurfaceAt(L.halfL * 0.02, ang, 0.012 * S));
        }
        const girthGeo = makeTaperedTube(girthPts, 0.024 * S, 20, 6, { profile: 'strap', aspect: 0.45 });
        bodyOffset.add(makeMesh('owl_girth_strap', girthGeo, matLeather));
        girthGeo.dispose();

        const chestStrapPts = [
            torsoSpec.evalSurfaceAt(L.halfL * 0.26, -72 * Math.PI / 180, 0.014 * S),
            torsoSpec.evalSurfaceAt(L.halfL * 0.56, -118 * Math.PI / 180, 0.016 * S),
            torsoSpec.evalSurfaceAt(L.halfL * 0.68, Math.PI, 0.018 * S),
            torsoSpec.evalSurfaceAt(L.halfL * 0.56, 118 * Math.PI / 180, 0.016 * S),
            torsoSpec.evalSurfaceAt(L.halfL * 0.26, 72 * Math.PI / 180, 0.014 * S)
        ];
        const chestStrapGeo = makeTaperedTube(chestStrapPts, 0.022 * S, 16, 6, { profile: 'strap', aspect: 0.45 });
        bodyOffset.add(makeMesh('owl_chest_harness', chestStrapGeo, matLeather));
        chestStrapGeo.dispose();

        const breastPt = torsoSpec.evalSurfaceAt(L.halfL * 0.68, Math.PI, 0.024 * S);
        const medallionGeo = makeLatheProfile([
            [0, -0.014 * S], [0.068 * S, -0.012 * S], [0.072 * S, 0.004 * S], [0.052 * S, 0.016 * S], [0, 0.018 * S]
        ], 14);
        const medallion = makeMesh('owl_chest_medallion', medallionGeo, matBrass);
        medallion.position.set(breastPt[0], breastPt[1], breastPt[2]);
        medallion.rotation.x = Math.PI * 0.62;
        bodyOffset.add(medallion);
        medallionGeo.dispose();

        // Stirrups on left & right flanks
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const topP = torsoSpec.evalSurfaceAt(L.halfL * 0.06, sgn * (68 * Math.PI / 180), 0.018 * S);
            const botP = [topP[0] + sgn * 0.05 * S, topP[1] - 0.28 * S, topP[2] - 0.02 * S];
            makeStrutBetween(`owl_stirrup_strap_${side}`, topP, botP, 0.012 * S, matLeather, { embed: 0.015 * S, parent: bodyOffset });
            const stGeo = new THREE.TorusGeometry(0.048 * S, 0.010 * S, 8, 12);
            const stirrup = makeMesh(`owl_stirrup_${side}`, stGeo, matBrass);
            stirrup.position.set(botP[0], botP[1] - 0.036 * S, botP[2]);
            stirrup.rotation.y = Math.PI * 0.5;
            bodyOffset.add(stirrup);
        }

        // Macro Hero Asymmetry: Right-flank Bedroll + Left-flank Hanging Spirit Lantern
        if (L.hasTravelGear) {
            buildSaddleBedroll('owl_saddle_bedroll', torsoSpec, {
                cloth: matCloth, strap: matLeather, buckle: matBrass
            }, {
                scale: S,
                placement: 'flank_longitudinal',
                side: 'r',
                zCenter: -L.halfL * 0.30,
                angRad: 66 * Math.PI / 180,
                radius: 0.078 * S,
                length: 0.34 * S,
                parent: bodyOffset
            });

            // Left-side hanging spirit lantern on a curved brass arm
            const lAnchor = torsoSpec.evalSurfaceAt(-L.halfL * 0.22, 64 * Math.PI / 180, -0.01 * S);
            const lTip = [lAnchor[0] + 0.12 * S, lAnchor[1] + 0.05 * S, lAnchor[2] - 0.04 * S];
            const armGeo = makeTaperedTube([
                lAnchor,
                [lAnchor[0] + 0.08 * S, lAnchor[1] + 0.09 * S, lAnchor[2] - 0.02 * S],
                lTip
            ], [0.016 * S, 0.012 * S, 0.010 * S], 10, 6);
            bodyOffset.add(makeMesh('owl_lantern_arm', armGeo, matBrass));
            armGeo.dispose();

            const lanternPivot = markNamedPart(makeBonePivot('lantern_pivot', bodyOffset, lTip, {
                role: 'dangling_prop', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-25, 25], z: [-25, 25] }
            }));
            const lOffset = makeOffsetGroup(lanternPivot, 'lantern_offset', { rot: [-L.bodyPitchRad, 0, 0], pos: [0, 0, 0] });

            const capGeo = makeLatheProfile([
                [0, 0], [0.022 * S, -0.012 * S], [0.068 * S, -0.045 * S], [0.058 * S, -0.058 * S], [0, -0.058 * S]
            ], 10);
            lOffset.add(makeMesh('owl_lantern_cap', capGeo, matBrass));
            capGeo.dispose();

            const coreGeo = makeLatheProfile([
                [0, -0.052 * S], [0.046 * S, -0.058 * S], [0.052 * S, -0.105 * S], [0.042 * S, -0.152 * S], [0, -0.158 * S]
            ], 10);
            lOffset.add(makeMesh('owl_lantern_core', coreGeo, matGlow, false));
            coreGeo.dispose();

            const baseGeo = makeLatheProfile([
                [0, -0.150 * S], [0.058 * S, -0.154 * S], [0.044 * S, -0.178 * S], [0.016 * S, -0.192 * S], [0, -0.198 * S]
            ], 10);
            lOffset.add(makeMesh('owl_lantern_base', baseGeo, matBrass));
            baseGeo.dispose();
        }

        saddleSeatPos = [0, seatBaseY + 0.095 * S, 0.0 * S];
    }

    // 7. Standard Blind-Plug Sockets & Analytical Colliders
    addSocket('saddle_seat', bodyOffset, saddleSeatPos, [-L.bodyPitchRad, 0, 0], {
        accepts: ['character_rider']
    });
    addSocket('head_top', headPivot, [0, L.craniumH * 0.56, L.headLen * 0.14], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status']
    });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.78], [0, 0, 0], {
        accepts: ['vfx_breath']
    });
    addSocket('reins_l', headPivot, [L.craniumW * 0.42, -0.04 * S, L.headLen * 0.25], [0, 0, 0], {
        accepts: ['reins_anchor']
    });
    addSocket('reins_r', headPivot, [-L.craniumW * 0.42, -0.04 * S, L.headLen * 0.25], [0, 0, 0], {
        accepts: ['reins_anchor']
    });
    if (L.hasSaddle) {
        addSocket('saddlebag_l', bodyOffset, [sRear.rx * 0.92, sRear.cy + 0.06 * S, -L.halfL * 0.34], [0, Math.PI * 0.5, 0], {
            accepts: ['prop_small', 'pickup']
        });
    }

    addAutoCollider(torsoMesh, { name: 'col_owl_torso', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });
    addAutoCollider(headMesh, { name: 'col_owl_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });
    addAutoCollider(wingChains.l.elbowHost, { name: 'col_owl_wing_l', type: 'box', parentNode: wingChains.l.elbowPivot, layer: 'creature' });
    addAutoCollider(wingChains.r.elbowHost, { name: 'col_owl_wing_r', type: 'box', parentNode: wingChains.r.elbowPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number((L.chestRx * 2 + 0.32 * S).toFixed(4))
        }
    });
}
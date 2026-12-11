// Asset: giant_beetle_mount | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Hexapod Rhinoceros-Scarab Mount · Chibi-Heroic Vinyl Carapace, Articulated Elytra, Horn & Expedition Tack

export const meta = {
    id: 'giant_beetle_mount',
    name: 'Giant Beetle Mount',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'beetle', 'scarab', 'insect', 'fantasy', 'expedition'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_scarab', options: ['emerald_scarab', 'obsidian_stag', 'amber_dynastes'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.72, min: 1.48, max: 1.96, step: 0.08 },
        hornScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.4, step: 0.15 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Scarab', values: { colorway: 'emerald_scarab', accentColor: '', bodyLength: 1.72, hornScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Beetle', values: { colorway: 'emerald_scarab', accentColor: '', bodyLength: 1.48, hornScale: 0.65, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal War-Dynastes', values: { colorway: 'amber_dynastes', accentColor: '', bodyLength: 1.96, hornScale: 1.4, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Abyssal Glow-Stag', values: { colorway: 'obsidian_stag', accentColor: '#00E5FF', bodyLength: 1.76, hornScale: 1.15, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Scout Dynastes', values: { colorway: 'amber_dynastes', accentColor: '#FF9E2C', bodyLength: 1.80, hornScale: 1.3, armorTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['beetle_rider_ranger', 'chitin_war_lance', 'expedition_camp_tent', 'glow_fungus_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures, buildCreatureNeck,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof,
        makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile, makeSmoothBlob, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, makeStrutBetween,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_scarab', 'obsidian_stag', 'amber_dynastes'], 'emerald_scarab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.48, 1.96, 1.72);
    const hornScale = clamp(options.hornScale, 0.65, 1.4, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        emerald_scarab: {
            chitin: '#1E6B52', chitinDark: '#16352E', ventral: '#B89B6A',
            horn: '#26232B', leather: '#5A3A22', cloth: '#C93B4B', brass: '#D4A24C', glow: '#FF9E2C'
        },
        obsidian_stag: {
            chitin: '#2A2F42', chitinDark: '#191C28', ventral: '#6A7185',
            horn: '#1C1E26', leather: '#3F2D24', cloth: '#2F6FD6', brass: '#B8C4D0', glow: '#00E5FF'
        },
        amber_dynastes: {
            chitin: '#B86B22', chitinDark: '#4D2B14', ventral: '#E2C285',
            horn: '#2E1E16', leather: '#5A3A22', cloth: '#3B8C5A', brass: '#E2B454', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_scarab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.44 * S,
        chestRy: 0.34 * S,
        hipY: 0.70 * S,
        frontZ: bodyLength * 0.27 * S,
        midZ: -bodyLength * 0.02 * S,
        rearZ: -bodyLength * 0.30 * S,
        saddleZ: 0.08 * S,
        headLen: 0.36 * S,
        hornLen: 0.52 * hornScale * S,
        pronotumHornLen: 0.26 * hornScale * S,
        stirrupDrop: 0.36 * S
    });

    const matChitin = makeMat('mat_beetle_chitin', 'primary_surface', {
        color: pal.chitin, roughness: 0.28, metalness: 0.18, hdrMetalness: 0.46,
        clearcoat: 0.65, clearcoatRoughness: 0.18, microKind: 'scales', weathering: 'subtle'
    });
    const matChitinDark = makeMat('mat_beetle_dark', 'organic_skin', {
        color: pal.chitinDark, roughness: 0.50, metalness: 0.08, microKind: 'hide_wrinkle'
    });
    const matVentral = makeMat('mat_beetle_ventral', 'secondary_trim', {
        color: pal.ventral, roughness: 0.68, metalness: 0.04, microKind: 'hide_wrinkle'
    });
    const matHorn = makeMat('mat_beetle_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.34, metalness: 0.10, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_beetle_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matCloth = makeMat('mat_beetle_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_beetle_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_beetle_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_beetle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('mat_beetle_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#231D18';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.ellipse(cx, cy + h * 0.04, w * 0.16, h * 0.22, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.16, w * 0.08, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_scarab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beetle_chitin) matByName.mat_beetle_chitin.color.set(p.chitin);
        if (matByName.mat_beetle_dark) matByName.mat_beetle_dark.color.set(p.chitinDark);
        if (matByName.mat_beetle_ventral) matByName.mat_beetle_ventral.color.set(p.ventral);
        if (matByName.mat_beetle_horn) matByName.mat_beetle_horn.color.set(p.horn);
        if (matByName.mat_beetle_leather) matByName.mat_beetle_leather.color.set(p.leather);
        if (matByName.mat_beetle_cloth) matByName.mat_beetle_cloth.color.set(p.cloth);
        if (matByName.mat_beetle_brass) matByName.mat_beetle_brass.color.set(p.brass);
        if (matByName.mat_beetle_glow) {
            matByName.mat_beetle_glow.color.set(g);
            setDayEmissive(matByName.mat_beetle_glow, g, 0.22);
            setNightEmissive(matByName.mat_beetle_glow, g, 1.45);
        }
    });

    // ---- 1. Root & 3-Zone Armored Carapace Torso ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-30, 30], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 1.04, 0.86, 0.05 * S, {
        proportionMode: 'chibi_steed', dorsalRidge: 0.03, sternalKeel: 0.08, bellyFlat: 0.14
    });
    const torsoMesh = markNamedPart(makeMesh('beetle_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matChitinDark));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.50);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.44);

    // Segmented ventral sternites (countershading + underside detail)
    for (let i = 0; i < 4; i++) {
        const zVal = L.halfL * (0.48 - i * 0.34);
        const sPlate = torsoSpec.evalAtZ(zVal);
        const scuteGeo = makeCurvedPatch(sPlate.rx * 1.42, 0.22 * S, 0.022 * S, 1.35, 0.25, { segX: 6, segY: 3, oval: 0.35 });
        const scute = makeMesh(`beetle_sternite_${i + 1}`, scuteGeo, matVentral);
        scute.position.set(0, sPlate.botY + 0.014 * S, zVal);
        scute.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scute);
        scuteGeo.dispose();
    }

    // Broad Pronotum Shield (front thorax carapace dome)
    const pronotumGeo = makeSmoothBlob(0.38 * S, { wSeg: 14, hSeg: 10, amp: 0.035, freq: 2.2, scaleX: 1.24, scaleY: 0.72, scaleZ: 0.92, seed: 11 });
    const pronotumMesh = markNamedPart(makeMesh('beetle_pronotum', pronotumGeo, matChitin));
    pronotumMesh.position.set(0, sFront.cy + sFront.ry * 0.38, L.halfL * 0.52);
    pronotumMesh.rotation.x = 0.18;
    bodyPivot.add(pronotumMesh);
    pronotumGeo.dispose();

    // Forward Pronotum Horn (scales with hornScale, strictly clear of rider_seat)
    const pHornPts = [
        [0, sFront.topY + 0.02 * S, L.halfL * 0.46],
        [0, sFront.topY + 0.11 * S, L.halfL * 0.58 + L.pronotumHornLen * 0.45],
        [0, sFront.topY + 0.08 * S, L.halfL * 0.62 + L.pronotumHornLen]
    ];
    const pHornGeo = makeTaperedTube(pHornPts, [0.072 * S, 0.044 * S, 0.014 * S], 10, 8, { profile: 'd_trim', aspect: 0.85, normalHint: [0, 1, 0] });
    bodyPivot.add(markNamedPart(makeMesh('beetle_pronotum_horn', pHornGeo, matHorn)));
    pHornGeo.dispose();

    // Central Scutellum Triangle Badge behind saddle
    const scutGeo = makeBeveledExtrude([[-0.11 * S, 0.08 * S], [0.11 * S, 0.08 * S], [0, -0.14 * S]], 0.034 * S, 0.008 * S, { axis: 'y', bevelSegments: 2 });
    const scutMesh = markNamedPart(makeMesh('beetle_scutellum', scutGeo, matChitinDark));
    const scutPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.24 * S, 0, 0.014 * S);
    scutMesh.position.set(scutPt[0], scutPt[1], scutPt[2]);
    scutMesh.rotation.x = -0.20;
    bodyPivot.add(scutMesh);
    scutGeo.dispose();

    // Articulated Left & Right Elytra (Armored Wing Cases)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const elyPivot = markNamedPart(mountPivotAtLocal(`elytron_${side}_pivot`, bodyPivot, [sgn * 0.055 * S, sRear.topY + 0.02 * S, L.saddleZ - 0.24 * S], {
            role: 'wing_case', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-32, 4], y: side === 'l' ? [0, 38] : [-38, 0], z: side === 'l' ? [0, 26] : [-26, 0] }
        }));
        const elyOff = makeOffsetGroup(elyPivot, `elytron_${side}_offset`, { rot: [-0.08, sgn * 0.05, sgn * 0.06] });
        const shellGeo = makeSmoothBlob(0.36 * S, { wSeg: 14, hSeg: 10, amp: 0.028, freq: 2.0, scaleX: 0.72, scaleY: 0.68, scaleZ: 1.56, seed: side === 'l' ? 21 : 22 });
        const shellMesh = markNamedPart(makeMesh(`beetle_elytron_${side}`, shellGeo, matChitin));
        shellMesh.position.set(sgn * 0.19 * S, -0.12 * S, -0.34 * S);
        shellMesh.rotation.set(0.18, sgn * -0.06, sgn * -0.16);
        elyOff.add(shellMesh);
        shellGeo.dispose();

        // Dorsal longitudinal striae ridge along each elytron
        const ribPts = [
            [sgn * 0.10 * S, 0.05 * S, -0.06 * S],
            [sgn * 0.22 * S, 0.01 * S, -0.36 * S],
            [sgn * 0.16 * S, -0.18 * S, -0.68 * S]
        ];
        const ribGeo = makeTaperedTube(ribPts, [0.020 * S, 0.026 * S, 0.014 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
        elyOff.add(makeMesh(`beetle_elytron_rib_${side}`, ribGeo, armorTier >= 2 ? matBrass : matChitinDark));
        ribGeo.dispose();

        // Rear marginal flange bumper
        const rimGeo = makeRoundedBox(0.042 * S, 0.036 * S, 0.44 * S, 0.012 * S, 1, 2.3);
        const rimMesh = makeMesh(`beetle_elytron_rim_${side}`, rimGeo, armorTier >= 2 ? matBrass : matChitinDark);
        rimMesh.position.set(sgn * 0.36 * S, -0.22 * S, -0.36 * S);
        rimMesh.rotation.set(0.22, sgn * -0.10, sgn * -0.30);
        elyOff.add(rimMesh);
        rimGeo.dispose();
    }

    // ---- 2. Cervical Bridge, Armored Head, Cephalic Horn, Mandibles & Antennae ----
    const headSpec = {
        headProfile: 'arthropod_insect', headLen: L.headLen,
        craniumW: 0.30 * S, craniumH: 0.24 * S, snoutW: 0.18 * S, snoutH: 0.13 * S, snoutDrop: 0.025 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matChitinDark, {
        scale: S, name: 'beetle_cervix', zNeck: L.halfL * 0.80,
        neckH: 0.10 * S, neckFwd: 0.20 * S, rBase: 0.19 * S, rMid: 0.16 * S, rTip: 0.14 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 2
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 28], y: [-38, 38], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.18, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('beetle_head', makeCreatureHeadLoft(headSpec), matChitin));
    headOffset.add(headMesh);
    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matChitin, trim: matChitinDark, horn: matHorn }, {
        faceHost: headOffset, archetypeRole: 'arthropod_insect', irisColor: glowHex, hasArticulatedJaw: false
    });

    // Sweeping Bifurcated Cephalic Rhinoceros Horn
    const cHornPts = [
        [0, 0.01 * S, L.headLen * 0.42],
        [0, 0.05 * S, L.headLen * 0.72 + L.hornLen * 0.42],
        [0, 0.22 * S, L.headLen * 0.76 + L.hornLen * 0.88],
        [0, 0.34 * S, L.headLen * 0.68 + L.hornLen * 0.96]
    ];
    const cHornGeo = makeTaperedTube(cHornPts, [0.068 * S, 0.046 * S, 0.030 * S, 0.018 * S], 12, 8, { profile: 'd_trim', aspect: 0.88, normalHint: [0, 1, 0] });
    headOffset.add(markNamedPart(makeMesh('beetle_cephalic_horn', cHornGeo, matHorn)));
    cHornGeo.dispose();

    // Forked Y-Tines at Cephalic Horn Tip
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tinePts = [
            [0, 0.31 * S, L.headLen * 0.70 + L.hornLen * 0.92],
            [sgn * 0.055 * S, 0.39 * S, L.headLen * 0.67 + L.hornLen * 1.02],
            [sgn * 0.085 * S, 0.43 * S, L.headLen * 0.62 + L.hornLen * 1.04]
        ];
        const tineGeo = makeTaperedTube(tinePts, [0.018 * S, 0.013 * S, 0.005 * S], 6, 6);
        headOffset.add(makeMesh(`beetle_horn_tine_${side}`, tineGeo, matHorn));
        tineGeo.dispose();
    }

    if (armorTier >= 2) {
        headOffset.add(makeMesh('beetle_chamfron', makeConformedHeadArmor(headSpec, { clearance: 0.012 * S, spanAngleDeg: 74, thickness: 0.016 * S }), matBrass));
        const hornRingGeo = makeLatheProfile([[0.044 * S, -0.018 * S], [0.056 * S, -0.012 * S], [0.056 * S, 0.012 * S], [0.044 * S, 0.018 * S], [0.044 * S, -0.018 * S]], 12);
        const hornRing = makeMesh('beetle_horn_band', hornRingGeo, matBrass);
        hornRing.position.set(0, 0.07 * S, L.headLen * 0.72 + L.hornLen * 0.44);
        hornRing.rotation.x = Math.PI * 0.42;
        headOffset.add(hornRing);
        hornRingGeo.dispose();
    }

    // Articulated Pincer Mandibles & Lamellate Club Antennae
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const mandPivot = mountPivotAtLocal(`mandible_${side}_pivot`, headOffset, [sgn * 0.085 * S, -0.055 * S, L.headLen * 0.62], {
            role: 'mandible_pinch', order: 'YXZ', axes: ['y'], limitsDeg: { y: side === 'l' ? [-22, 14] : [-14, 22] }
        });
        const mandPts = [
            [0, 0, 0],
            [sgn * 0.065 * S, -0.01 * S, 0.11 * S],
            [sgn * 0.025 * S, -0.015 * S, 0.21 * S]
        ];
        const mandGeo = makeTaperedTube(mandPts, [0.028 * S, 0.022 * S, 0.008 * S], 8, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
        mandPivot.add(makeMesh(`beetle_mandible_${side}`, mandGeo, matHorn));
        mandGeo.dispose();

        const antPivot = mountPivotAtLocal(`antenna_${side}_pivot`, headOffset, [sgn * 0.115 * S, 0.015 * S, L.headLen * 0.56], {
            role: 'antenna_twitch', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 20], y: [-25, 25] }
        });
        const antPts = [
            [0, 0, 0],
            [sgn * 0.10 * S, 0.05 * S, 0.08 * S],
            [sgn * 0.16 * S, 0.08 * S, 0.16 * S]
        ];
        const antGeo = makeTaperedTube(antPts, [0.011 * S, 0.009 * S, 0.007 * S], 8, 6);
        antPivot.add(makeMesh(`beetle_antenna_stalk_${side}`, antGeo, matChitinDark));
        antGeo.dispose();
        for (let f = 0; f < 3; f++) {
            const fanGeo = makeRoundedBox(0.014 * S, 0.048 * S, 0.022 * S, 0.005 * S, 1, 2.3);
            const fan = makeMesh(`beetle_antenna_lamella_${side}_${f}`, fanGeo, matVentral);
            fan.position.set(sgn * (0.165 + f * 0.014) * S, (0.082 + f * 0.006) * S, (0.165 + f * 0.012) * S);
            fan.rotation.set(0.3, sgn * 0.4, sgn * (-0.35 - f * 0.18));
            antPivot.add(fan);
            fanGeo.dispose();
        }
    }

    // ---- 3. Six Articulated Chitin Legs (Front, Mid, Rear Pairs Planted on Y=0) ----
    const deg = Math.PI / 180;
    const legPairs = [
        { prefix: 'f', zPos: L.frontZ, restX: 12, lowerX: -16, ankleX: -6, spreadZDeg: 18, rTop: 0.088 * S, rJoint: 0.062 * S, rEnd: 0.044 * S },
        { prefix: 'm', zPos: L.midZ, restX: -4, lowerX: 12, ankleX: -8, spreadZDeg: 22, rTop: 0.092 * S, rJoint: 0.064 * S, rEnd: 0.045 * S },
        { prefix: 'r', zPos: L.rearZ, restX: -18, lowerX: 38, ankleX: -20, spreadZDeg: 16, rTop: 0.096 * S, rJoint: 0.066 * S, rEnd: 0.046 * S }
    ];
    let frontLegLen = 0.65 * S;
    let rearLegLen = 0.65 * S;
    for (const cfg of legPairs) {
        const a1 = cfg.restX * deg, a2 = (cfg.restX + cfg.lowerX) * deg, a3 = (cfg.restX + cfg.lowerX + cfg.ankleX) * deg;
        const cosZ = Math.cos(cfg.spreadZDeg * deg);
        const cosSum = (Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22) * cosZ;
        const sLeg = torsoSpec.evalAtZ(cfg.zPos);
        const originY = sLeg.cy - sLeg.ry * 0.28;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.62, cosSum);
        if (cfg.prefix === 'f') frontLegLen = totalDrop;
        if (cfg.prefix === 'r') rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const coxaX = sgn * (sLeg.rx * 0.78);
            const coxaGeo = makeSmoothBlob(0.098 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.1, scaleY: 0.95, scaleZ: 1.15, seed: 30 + sgn });
            const coxaDome = makeMesh(`coxa_dome_${cfg.prefix}${side}`, coxaGeo, matChitin);
            coxaDome.position.set(coxaX, originY + 0.01 * S, cfg.zPos);
            bodyPivot.add(coxaDome);
            coxaGeo.dispose();

            const leg = makeSkinnedLimb(`leg_${cfg.prefix}${side}`, matChitinDark, {
                digitigrade: true,
                upperLen: totalDrop * 0.42, lowerLen: totalDrop * 0.36, tarsusLen: totalDrop * 0.22,
                rTop: cfg.rTop, rJoint: cfg.rJoint, rEnd: cfg.rEnd, chubbyFlare: 0.22,
                profile: 'anatomical_leg', isLeg: true,
                origin: [coxaX, originY, cfg.zPos],
                restAngleXDeg: cfg.restX, restAngleZDeg: sgn * cfg.spreadZDeg,
                lowerBendXDeg: cfg.lowerX, ankleBendXDeg: cfg.ankleX,
                upperBoneName: `leg_${cfg.prefix}${side}_pivot`,
                lowerBoneName: `shin_${cfg.prefix}${side}_pivot`,
                ankleBoneName: `ankle_${cfg.prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            // Chitin tibia spur plate
            const spurGeo = makeRoundedBox(0.032 * S, 0.095 * S, 0.044 * S, 0.010 * S, 1, 2.3);
            const spurMesh = makeMesh(`tibia_spur_${cfg.prefix}${side}`, spurGeo, matChitin);
            spurMesh.position.set(sgn * (cfg.rJoint * 0.85), -totalDrop * 0.16, -0.012 * S);
            leg.lowerAttachFrame.add(spurMesh);
            spurGeo.dispose();

            if (armorTier >= 3) {
                const greaveGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.86, clearance: 0.012 * S, flareTop: 0.010 * S, flareBot: 0.008 * S, radialSeg: 10 });
                leg.lowerAttachFrame.add(makeMesh(`leg_greave_${cfg.prefix}${side}`, greaveGeo, matBrass));
                greaveGeo.dispose();
            }

            const clawFoot = makeSculptedPawOrHoof(`tarsus_${cfg.prefix}${side}`, 'reptile_talon', { primary: matChitinDark, claw: matHorn, pad: matVentral }, { scale: S * 0.92 });
            clawFoot.position.set(...leg.footLocalPos);
            clawFoot.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(clawFoot);
        }
    }

    // ---- 4. Conformed Saddle, Expedition Tack, Hero Asymmetry & Lanterns ----
    if (armorTier >= 1) {
        const saddlePad = markNamedPart(makeMesh(
            'beetle_saddle_pad',
            makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.24 * S, L.saddleZ + 0.24 * S, { thickness: 0.024 * S, clearance: 0.010 * S, spanAngleDeg: 108 }),
            matLeather
        ));
        bodyPivot.add(saddlePad);

        const blanket = makeMesh(
            'beetle_saddle_blanket',
            makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.28 * S, L.saddleZ + 0.26 * S, { thickness: 0.014 * S, clearance: 0.004 * S, spanAngleDeg: 122 }),
            matCloth
        );
        bodyPivot.add(blanket);

        // Pommel (front) & Cantle (rear) — strictly outside |z - L.saddleZ| <= 0.14 * S
        const pomPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.21 * S, 0, 0.022 * S);
        const pomGeo = makeRoundedBox(0.32 * S, 0.11 * S, 0.075 * S, 0.024 * S, 2, 2.4);
        const pomMesh = makeMesh('beetle_saddle_pommel', pomGeo, matLeather);
        pomMesh.position.set(pomPt[0], pomPt[1] + 0.036 * S, pomPt[2]);
        pomMesh.rotation.x = 0.22;
        bodyPivot.add(pomMesh);
        pomGeo.dispose();

        const canPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.20 * S, 0, 0.024 * S);
        const canGeo = makeRoundedBox(0.38 * S, 0.13 * S, 0.08 * S, 0.026 * S, 2, 2.4);
        const canMesh = makeMesh('beetle_saddle_cantle', canGeo, matLeather);
        canMesh.position.set(canPt[0], canPt[1] + 0.044 * S, canPt[2]);
        canMesh.rotation.x = -0.24;
        bodyPivot.add(canMesh);
        canGeo.dispose();

        // Hero Asymmetry #1: Rolled expedition bedroll on right flank
        buildSaddleBedroll('beetle_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.26 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Hero Asymmetry #2: Expedition leather satchel on left flank
        const satFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.20 * S, 1.18, 0.024 * S);
        const satGroup = makeOffsetGroup(bodyPivot, 'beetle_satchel_l_group', { pos: satFrame.pos, rot: satFrame.rotLongitudinal });
        const satBoxGeo = makeRoundedBox(0.22 * S, 0.16 * S, 0.085 * S, 0.020 * S, 1, 2.3);
        const satBox = makeMesh('beetle_satchel_l', satBoxGeo, matLeather);
        satBox.rotation.z = (rand() - 0.5) * 0.06;
        satGroup.add(satBox);
        satBoxGeo.dispose();
        const claspGeo = makeRoundedBox(0.055 * S, 0.048 * S, 0.024 * S, 0.006 * S, 1, 2.4);
        const clasp = makeMesh('beetle_satchel_clasp_l', claspGeo, matBrass);
        clasp.position.set(0, 0.01 * S, 0.044 * S);
        satGroup.add(clasp);
        claspGeo.dispose();
    }

    if (armorTier >= 2) {
        // Heraldic Scarab Decal on Pronotum Shield
        mountSurfaceDecal('beetle_pronotum_emblem', pronotumMesh, decalCrest, [0.16 * S, 0.16 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, 0.02 * S], conformToSurface: 'auto'
        });

        // Hero Asymmetry #3: Hanging expedition lantern on front-right pronotum bracket
        const lanAnchor = [-(sFront.rx * 0.84), sFront.cy + sFront.ry * 0.42, L.halfL * 0.56];
        const lanTip = [-(sFront.rx * 1.10), sFront.cy + sFront.ry * 0.50, L.halfL * 0.66];
        makeStrutBetween('beetle_lantern_arm_r', lanAnchor, lanTip, [0.016 * S, 0.012 * S], matBrass, { embedA: 0.03 * S, embedB: 0.01 * S, parent: bodyPivot });
        const lanCapGeo = makeLatheProfile([[0, 0], [0.058 * S, 0.012 * S], [0.048 * S, 0.042 * S], [0, 0.068 * S]], 10);
        const lanCap = makeMesh('beetle_lantern_cap_r', lanCapGeo, matBrass);
        lanCap.position.set(lanTip[0], lanTip[1] - 0.04 * S, lanTip[2]);
        bodyPivot.add(lanCap);
        lanCapGeo.dispose();
        const lanCoreGeo = makeRoundedBox(0.062 * S, 0.088 * S, 0.062 * S, 0.018 * S, 1, 2.4);
        const lanCore = makeMesh('beetle_lantern_core_r', lanCoreGeo, matGlow);
        lanCore.position.set(lanTip[0], lanTip[1] - 0.095 * S, lanTip[2]);
        bodyPivot.add(lanCore);
        lanCoreGeo.dispose();
        const lanGlassGeo = makeRoundedBox(0.078 * S, 0.104 * S, 0.078 * S, 0.022 * S, 1, 2.4);
        const lanGlass = makeMesh('beetle_lantern_glass_r', lanGlassGeo, matGlass);
        lanGlass.position.set(lanTip[0], lanTip[1] - 0.095 * S, lanTip[2]);
        bodyPivot.add(lanGlass);
        lanGlassGeo.dispose();
    }

    if (armorTier >= 3) {
        // War-Beetle Twin Brass Cantle Horns & Glowing Side Pods
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const rackPts = [
                [sgn * 0.16 * S, sMid.topY + 0.02 * S, L.saddleZ - 0.21 * S],
                [sgn * 0.25 * S, sMid.topY + 0.18 * S, L.saddleZ - 0.26 * S],
                [sgn * 0.28 * S, sMid.topY + 0.30 * S, L.saddleZ - 0.22 * S]
            ];
            const rackGeo = makeTaperedTube(rackPts, [0.024 * S, 0.018 * S, 0.010 * S], 8, 6);
            bodyPivot.add(makeMesh(`beetle_war_rack_${side}`, rackGeo, matBrass));
            rackGeo.dispose();

            const gemGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.01 });
            const gemMesh = makeMesh(`beetle_rack_orb_${side}`, gemGeo, matGlow);
            gemMesh.position.set(sgn * 0.28 * S, sMid.topY + 0.31 * S, L.saddleZ - 0.22 * S);
            bodyPivot.add(gemMesh);
            gemGeo.dispose();
        }
    }

    // ---- 5. Mandatory Mount Sockets, Swinging Stirrups & Analytical Colliders ----
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, armorTier >= 1 ? 0.038 * S : 0.016 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.03 * S), sMid.cy + 0.06 * S, L.saddleZ + 0.05 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const strapGeo = makeRoundedBox(0.024 * S, L.stirrupDrop * 0.84, 0.044 * S, 0.006 * S, 1, 2.4);
        const strapMesh = makeMesh(`stirrup_strap_${side}`, strapGeo, matLeather);
        strapMesh.position.set(0, -L.stirrupDrop * 0.42, 0);
        stPivot.add(strapMesh);
        strapGeo.dispose();

        const ironGeo = makeRoundedBox(0.036 * S, 0.09 * S, 0.11 * S, 0.012 * S, 1, 2.4);
        const ironMesh = makeMesh(`stirrup_iron_${side}`, ironGeo, matBrass);
        ironMesh.position.set(0, -L.stirrupDrop * 0.88, 0);
        stPivot.add(ironMesh);
        ironGeo.dispose();

        addSocket(`stirrup_${side}`, stPivot, [0, -L.stirrupDrop, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.13 * S, 0.01 * S, L.headLen * 0.60], [0, 0, 0], { accepts: ['reins_anchor'] });
        const bagPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.22 * S, sgn * 1.15, 0.05 * S);
        addSocket(`saddlebag_${side}`, bodyPivot, bagPt, [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    addSocket('head_top', headOffset, [0, 0.14 * S, L.headLen * 0.24], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.05 * S, L.headLen * 0.82], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_beetle_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headOffset, { name: 'col_beetle_head', type: 'sphere', parentNode: headOffset, layer: 'creature', pad: 0.02 * S });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number(L.stirrupDrop.toFixed(4)),
            stridePhaseCount: 6
        }
    });
}
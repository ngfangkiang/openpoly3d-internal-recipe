// Asset: urban_rock_pigeon | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 02C aquatic_flyer | Rig: aquatic_flyer | Vinyl-Chibi Avian Flyer

export const meta = {
    id: 'urban_rock_pigeon',
    name: 'Urban Rock Pigeon',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'avian_glider', 'urban_bird'],
    sceneTags: ['bird', 'pigeon', 'avian', 'flyer', 'urban', 'animal_wild', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rock_slate', options: ['rock_slate', 'white_dove', 'brown_checker'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.30, step: 0.05 },
        wingFold: { type: 'number', group: 'structure', default: 0.12, min: 0.0, max: 0.78, step: 0.06 },
        hasCourierGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'City Courier Pigeon',
            values: { colorway: 'rock_slate', accentColor: '', wingSpan: 1.05, wingFold: 0.12, hasCourierGear: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Tucked Squab',
            values: { colorway: 'brown_checker', accentColor: '', wingSpan: 0.85, wingFold: 0.72, hasCourierGear: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Ceremonial Dove',
            values: { colorway: 'white_dove', accentColor: '', wingSpan: 1.30, wingFold: 0.04, hasCourierGear: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Dispatch',
            values: { colorway: 'rock_slate', accentColor: '#00E5FF', wingSpan: 1.10, wingFold: 0.18, hasCourierGear: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Swept Urban Glider',
            values: { colorway: 'brown_checker', accentColor: '#FF9E2C', wingSpan: 1.20, wingFold: 0.42, hasCourierGear: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['park_bench_birdhouse', 'rooftop_pigeon_coop', 'city_sparrow_companion', 'brass_courier_satchel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, buildCreatureNeck, makeCreatureHeadLoft,
        evalCreatureHeadPoint, buildCreatureFacialFeatures,
        makeBackMountWingChain, buildAvianWingPlumage, buildCreatureTail, makeFeatherGeo,
        makeCurvedPatch, makeSmoothBlob, makeTaperedTube, makeLatheProfile, makeRoundedBox, makeFaceted,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rock_slate', 'white_dove', 'brown_checker'], 'rock_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanRaw = clamp(options.wingSpan, 0.85, 1.30, 1.05);
    const wingFold = clamp(options.wingFold, 0.0, 0.78, 0.12);
    const hasCourierGear = options.hasCourierGear !== undefined ? Boolean(options.hasCourierGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan: wingSpanRaw, wingFold, hasCourierGear, nightMode, scale: S });

    const PALETTES = {
        rock_slate: {
            body: '#7A8594', covert: '#9AA5B4', primary: '#4F5968', bar: '#2B313B',
            rump: '#DCE3EC', neckTeal: '#2A8A6E', neckPlum: '#7B3E7A',
            head: '#586372', beak: '#383C42', cere: '#E5DDD0', feet: '#C96A5B',
            iris: '#E87A24', leather: '#5E3A24', brass: '#D4A24C', glow: '#FF9E2C'
        },
        white_dove: {
            body: '#EDF2F7', covert: '#F7FAFC', primary: '#D5DEE8', bar: '#B2BECB',
            rump: '#FFFFFF', neckTeal: '#C4D7E8', neckPlum: '#DDD2E6',
            head: '#F2F6FA', beak: '#CFA65E', cere: '#F5EFE4', feet: '#D47B6E',
            iris: '#D97B29', leather: '#7A4E2D', brass: '#D8AC52', glow: '#00E5FF'
        },
        brown_checker: {
            body: '#8E6248', covert: '#B88D6D', primary: '#5A3D2C', bar: '#362318',
            rump: '#DECBB8', neckTeal: '#356E66', neckPlum: '#7C4552',
            head: '#6B4834', beak: '#3B302A', cere: '#E8DAC8', feet: '#BA6052',
            iris: '#E08628', leather: '#4B2E1B', brass: '#CFA048', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rock_slate;
    const glowHex = resolveHex(accentColor, pal.glow);
    const neckSheenHex = resolveHex(accentColor, pal.neckTeal);

    const wingSpanVal = wingSpanRaw * S;
    const chestRxVal = 0.150 * S;
    const singleWingSpan = Math.max(0.24 * S, (wingSpanVal - chestRxVal * 1.45) * 0.5);

    const L = strictLayout({
        S,
        bodyLen: 0.54 * S,
        halfL: 0.27 * S,
        chestRx: chestRxVal,
        chestRy: 0.172 * S,
        neckH: 0.135 * S,
        neckFwd: 0.072 * S,
        headLen: 0.185 * S,
        craniumW: 0.118 * S,
        craniumH: 0.116 * S,
        wingSpan: wingSpanVal,
        wingFold,
        humerusLen: singleWingSpan * 0.30,
        radiusLen: singleWingSpan * 0.36,
        manusLen: singleWingSpan * 0.34,
        tailBaseLen: 0.11 * S,
        tailFeatherLen: 0.27 * S,
        tarsusLen: 0.115 * S,
        rTarsus: 0.011 * S,
        rToe: 0.0065 * S,
        rCapsule: 0.016 * S,
        rBead: 0.012 * S
    });

    const matBody = makeMat('mat_pigeon_body', 'primary_surface', {
        color: pal.body, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCovert = makeMat('mat_pigeon_covert', 'secondary_trim', {
        color: pal.covert, roughness: 0.70, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPrimary = makeMat('mat_pigeon_primary', 'secondary_trim', {
        color: pal.primary, roughness: 0.68, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matWingBar = makeMat('mat_pigeon_wingbar', 'secondary_trim', {
        color: pal.bar, roughness: 0.64, metalness: 0.04
    });
    const matRump = makeMat('mat_pigeon_rump', 'cloth_accent', {
        color: pal.rump, roughness: 0.76, metalness: 0.01
    });
    const matHead = makeMat('mat_pigeon_head', 'primary_surface', {
        color: pal.head, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matNeckTeal = makeMat('mat_pigeon_neck_teal', 'cloth_accent', {
        color: neckSheenHex, roughness: 0.38, metalness: 0.24, hdrMetalness: 0.42
    });
    const matNeckPlum = makeMat('mat_pigeon_neck_plum', 'cloth_accent', {
        color: pal.neckPlum, roughness: 0.40, metalness: 0.20, hdrMetalness: 0.38
    });
    const matBeak = makeMat('mat_pigeon_beak', 'organic_skin', {
        color: pal.beak, roughness: 0.30, metalness: 0.06, microKind: 'horn_bone'
    });
    const matCere = makeMat('mat_pigeon_cere', 'organic_skin', {
        color: pal.cere, roughness: 0.48, metalness: 0.02
    });
    const matFeet = makeMat('mat_pigeon_feet', 'organic_skin', {
        color: pal.feet, roughness: 0.54, metalness: 0.02, microKind: 'scales'
    });
    const matLeather = makeMat('mat_pigeon_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_pigeon_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_pigeon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCourierSeal = makeCanvasDecal('mat_pigeon_courier_seal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#B8323B';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8BE68';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.80, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF3D6';
        ctx.font = `bold ${Math.round(w * 0.30)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AIR', cx, cy - h * 0.08, w * 0.56);
        ctx.font = `bold ${Math.round(w * 0.18)}px sans-serif`;
        ctx.fillText('POST', cx, cy + h * 0.16, w * 0.52);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rock_slate;
        const g = rHex(applied.accentColor, p.glow);
        const nt = rHex(applied.accentColor, p.neckTeal);
        if (matByName.mat_pigeon_body) matByName.mat_pigeon_body.color.set(p.body);
        if (matByName.mat_pigeon_covert) matByName.mat_pigeon_covert.color.set(p.covert);
        if (matByName.mat_pigeon_primary) matByName.mat_pigeon_primary.color.set(p.primary);
        if (matByName.mat_pigeon_wingbar) matByName.mat_pigeon_wingbar.color.set(p.bar);
        if (matByName.mat_pigeon_rump) matByName.mat_pigeon_rump.color.set(p.rump);
        if (matByName.mat_pigeon_head) matByName.mat_pigeon_head.color.set(p.head);
        if (matByName.mat_pigeon_neck_teal) matByName.mat_pigeon_neck_teal.color.set(nt);
        if (matByName.mat_pigeon_neck_plum) matByName.mat_pigeon_neck_plum.color.set(p.neckPlum);
        if (matByName.mat_pigeon_beak) matByName.mat_pigeon_beak.color.set(p.beak);
        if (matByName.mat_pigeon_cere) matByName.mat_pigeon_cere.color.set(p.cere);
        if (matByName.mat_pigeon_feet) matByName.mat_pigeon_feet.color.set(p.feet);
        if (matByName.mat_pigeon_leather) matByName.mat_pigeon_leather.color.set(p.leather);
        if (matByName.mat_pigeon_brass) matByName.mat_pigeon_brass.color.set(p.brass);
        if (matByName.mat_pigeon_glow) {
            matByName.mat_pigeon_glow.color.set(g);
            setDayEmissive(matByName.mat_pigeon_glow, g, 0.35);
            setNightEmissive(matByName.mat_pigeon_glow, g, 1.65);
        }
    });

    // 1. Root & Avian Nose-Up Body Offset
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-40, 40], z: [-30, 30] }
    }));
    const pitchRad = -0.24 - L.wingFold * 0.14;
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [pitchRad, 0, 0], [0, 0, 0], { isPreview: false });

    // 2. Plump Teardrop Keel Torso + Layered Back/Rump/Breast Plumage
    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.75, 0.52, 0.022 * S, {
        dorsalRidge: 0.06, sternalKeel: 0.20, bellyFlat: 0.06,
        muscleProfile: { pectoralBulge: 0.14, flankTuck: 0.06 }
    });
    const torsoMesh = markNamedPart(makeMesh('pigeon_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matBody));
    bodyOffset.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.45);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.56);

    const breastGeo = makeSmoothBlob(L.chestRx * 0.84, { wSeg: 12, hSeg: 10, amp: 0.025, scaleX: 1.02, scaleY: 1.05, scaleZ: 0.86, seed: 11 });
    const breastMesh = makeMesh('pigeon_breast_puff', breastGeo, matCovert);
    breastMesh.position.set(0, sFront.cy - 0.028 * S, L.halfL * 0.36);
    bodyOffset.add(breastMesh);
    breastGeo.dispose();

    const mantleGeo = makeCurvedPatch(sMid.rx * 1.48, L.bodyLen * 0.46, 0.012 * S, 1 / (sMid.rx * 1.05), 0.25 / L.bodyLen, { segX: 8, segY: 6, oval: 0.88 });
    const mantleMesh = makeMesh('pigeon_mantle_cap', mantleGeo, matCovert);
    mantleMesh.rotation.x = -Math.PI * 0.5;
    mantleMesh.position.set(0, sMid.topY - 0.005 * S, L.halfL * 0.04);
    bodyOffset.add(mantleMesh);
    mantleGeo.dispose();

    const rumpGeo = makeCurvedPatch(sRear.rx * 1.42, L.bodyLen * 0.28, 0.011 * S, 1 / (sRear.rx * 1.02), 0.18 / L.bodyLen, { segX: 7, segY: 5, oval: 0.82 });
    const rumpMesh = makeMesh('pigeon_white_rump', rumpGeo, matRump);
    rumpMesh.rotation.x = -Math.PI * 0.5 - 0.12;
    rumpMesh.position.set(0, sRear.topY - 0.004 * S, -L.halfL * 0.50);
    bodyOffset.add(rumpMesh);
    rumpGeo.dispose();

    // 3. Skinned Neck + Iridescent Green/Plum Collar Rings
    const neckRes = buildCreatureNeck(torsoSpec, bodyOffset, matHead, {
        scale: S, zNeck: L.halfL * 0.78, embedChest: 0.036 * S, embedHead: 0.020 * S,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.54, rMid: 0.072 * S, rTip: 0.058 * S,
        craniumW: L.craniumW, craniumH: L.craniumH, boneCount: 3,
        name: 'pigeon_neck', pivotName: 'neck_pivot', bonePrefix: 'neck',
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-18, 18] }
    });
    markNamedPart(neckRes.neckPivot);

    const collarSpecs = [
        { name: 'pigeon_collar_teal', u: 0.28, rScale: 1.04, thick: 0.018 * S, mat: matNeckTeal },
        { name: 'pigeon_collar_plum', u: 0.58, rScale: 1.03, thick: 0.016 * S, mat: matNeckPlum }
    ];
    for (const cSpec of collarSpecs) {
        const nInfo = neckRes.evalNeckAt(cSpec.u, 0);
        const pts = [];
        const segs = 12;
        for (let i = 0; i <= segs; i++) {
            const ang = (i / segs) * Math.PI * 2;
            const rad = nInfo.radius * cSpec.rScale;
            pts.push([Math.sin(ang) * rad, Math.cos(ang) * rad * 0.22, Math.cos(ang) * rad]);
        }
        const ringGeo = makeTaperedTube(pts, cSpec.thick, 16, 6, { closed: true, profile: 'round' });
        const ringMesh = makeMesh(cSpec.name, ringGeo, cSpec.mat);
        ringMesh.position.set(nInfo.localPos[0], nInfo.localPos[1], nInfo.localPos[2]);
        nInfo.bone.add(ringMesh);
        ringGeo.dispose();
    }

    // 4. Head, Facial Features, Cere & Crown Plume
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, neckRes.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 28], y: [-45, 45], z: [-18, 18] }
    }));
    const headSpec = {
        headProfile: 'avian_raptor', headLen: L.headLen,
        craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: 0.044 * S, snoutH: 0.040 * S, snoutDrop: 0.012 * S, browRidge: 0.008 * S
    };
    const headMesh = markNamedPart(makeMesh('pigeon_head', makeCreatureHeadLoft(headSpec), matHead));
    headPivot.add(headMesh);
    const face = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matHead, trim: matBeak, horn: matBeak },
        { archetypeRole: 'avian_raptor', irisColor: pal.iris, pupilShape: 'round', hasArticulatedJaw: true }
    );

    const cerePos = evalCreatureHeadPoint(headSpec, 0.56, 0, 0.004 * S);
    const cereGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.15, seed: 23 });
    const cereMesh = makeMesh('pigeon_beak_cere', cereGeo, matCere);
    cereMesh.position.set(cerePos[0], cerePos[1], cerePos[2]);
    headPivot.add(cereMesh);
    cereGeo.dispose();

    const crownPos = evalCreatureHeadPoint(headSpec, 0.24, 0, -0.004 * S);
    const tuftGeo = makeFeatherGeo(0.042 * S, 0.022 * S, 0.007 * S, { segL: 4, ringPts: 6, droop: 0.008 * S, style: 'avian_organic' });
    const tuftMesh = makeMesh('pigeon_crown_tuft', tuftGeo, matHead);
    tuftMesh.position.set(crownPos[0], crownPos[1], crownPos[2]);
    tuftMesh.rotation.set(0.32, Math.PI, 0);
    headPivot.add(tuftMesh);
    tuftGeo.dispose();

    if (!hasCourierGear) {
        const crestGem = makeMesh('pigeon_iridescent_drop', makeFaceted(new THREE.OctahedronGeometry(L.rBead * 0.72, 0)), matGlow, false);
        const throatInfo = neckRes.evalNeckSurfaceAt(0.38, Math.PI, 0.005 * S);
        crestGem.position.set(throatInfo.localPos[0], throatInfo.localPos[1], throatInfo.localPos[2]);
        throatInfo.bone.add(crestGem);
    }

    // 5. 3-Stage Z-Fold Avian Wings + Shingled Plumage + Signature Twin Wingbars
    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            scapulaPos: [sgn * (L.chestRx * 0.76), L.chestRy * 0.34, L.halfL * 0.22],
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: L.wingFold
        });
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);

        buildAvianWingPlumage(chain, {
            primary: matPrimary,
            covert: matCovert,
            tip: matWingBar,
            frame: matBody
        }, {
            scale: S,
            style: 'avian_organic',
            scapularCount: 4,
            secondaryCount: 7,
            primaryCount: 8,
            chordScale: 1.05
        });

        for (let bIdx = 0; bIdx < 2; bIdx++) {
            const barLen = L.radiusLen * (0.86 - bIdx * 0.14);
            const barGeo = makeRoundedBox(barLen, 0.011 * S, 0.022 * S, 0.004 * S, { segments: 2 });
            const barMesh = makeMesh(`pigeon_wingbar_${side}_${bIdx + 1}`, barGeo, matWingBar);
            barMesh.position.set(
                chain.radiusEndLocal[0] * (0.48 + bIdx * 0.06),
                chain.radiusEndLocal[1] * 0.50 + 0.014 * S,
                chain.radiusEndLocal[2] * 0.45 - (0.045 + bIdx * 0.042) * S
            );
            barMesh.rotation.y = sgn * (0.14 + bIdx * 0.05);
            chain.elbowHost.add(barMesh);
            barGeo.dispose();
        }
        wingChains[side] = chain;
    }

    // 6. Skinned Tail Base + Fanned Rectrices & Upper Coverts
    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matBody, {
        scale: S, style: 'terrestrial', name: 'pigeon_tail_base',
        length: L.tailBaseLen, rMid: 0.052 * S, rTip: 0.032 * S,
        boneCount: 2, bonePrefix: 'tail',
        limitsDeg: { x: [-28, 28], y: [-24, 24], z: [-15, 15] }
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_rudder', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-24, 24] } });
    }

    const tailFeatherCount = 7;
    for (let i = 0; i < tailFeatherCount; i++) {
        const frac = (i / (tailFeatherCount - 1)) * 2 - 1;
        const fLen = L.tailFeatherLen * (1.0 - Math.abs(frac) * 0.10);
        const fMat = Math.abs(frac) > 0.72 ? matCovert : matPrimary;
        const fGeo = makeFeatherGeo(fLen, 0.044 * S, 0.008 * S, {
            segL: 5, ringPts: 6, droop: 0.012 * S,
            side: frac >= 0 ? 'l' : 'r', style: 'avian_organic'
        });
        const fMesh = makeMesh(`pigeon_tail_feather_${i + 1}`, fGeo, fMat);
        fMesh.position.set(frac * 0.024 * S, (1 - Math.abs(frac)) * 0.006 * S, 0.016 * S);
        fMesh.rotation.set(0.05 + (rand() - 0.5) * 0.03, Math.PI + frac * 0.42, frac * 0.06);
        tailRes.tipBone.add(fMesh);
        fGeo.dispose();

        const tipBandGeo = makeRoundedBox(0.034 * S, 0.009 * S, 0.042 * S, 0.003 * S, { segments: 2 });
        const tipBand = makeMesh(`pigeon_tail_band_${i + 1}`, tipBandGeo, matWingBar);
        const yawA = frac * 0.42;
        const bandDist = fLen * 0.78;
        tipBand.position.set(
            frac * 0.024 * S - Math.sin(yawA) * bandDist,
            (1 - Math.abs(frac)) * 0.006 * S - 0.004 * S,
            0.016 * S - Math.cos(yawA) * bandDist
        );
        tipBand.rotation.set(0.05, yawA, frac * 0.06);
        tailRes.tipBone.add(tipBand);
        tipBandGeo.dispose();
    }

    for (const cOff of [-1, 0, 1]) {
        const covGeo = makeFeatherGeo(0.115 * S, 0.038 * S, 0.008 * S, { segL: 4, ringPts: 6, droop: 0.006 * S, style: 'avian_organic' });
        const covMesh = makeMesh(`pigeon_tail_covert_${cOff + 2}`, covGeo, matBody);
        covMesh.position.set(cOff * 0.026 * S, 0.022 * S, 0.01 * S);
        covMesh.rotation.set(0.08, Math.PI + cOff * 0.22, cOff * 0.05);
        tailRes.bones[0].add(covMesh);
        covGeo.dispose();
    }

    // 7. Articulated Tucked / Perching Legs & Coral-Pink Feet
    const legOffsets = {};
    const legTuckPitch = 0.72 * (1.0 - L.wingFold * 0.82);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}_pivot`, bodyOffset, [sgn * L.chestRx * 0.44, -L.chestRy * 0.66, -L.halfL * 0.08], {
            role: 'avian_leg', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-55, 65], z: [-18, 18] }
        }));
        const legOff = makeOffsetGroup(legPivot, `leg_${side}_offset`, { rot: [legTuckPitch, 0, sgn * 0.06], pos: [0, 0, 0] });
        legOffsets[side] = legOff;

        const thighGeo = makeLatheProfile([
            [0, 0.032 * S], [0.036 * S, 0.024 * S], [0.032 * S, -0.015 * S], [0.016 * S, -0.048 * S], [0, -0.052 * S]
        ], 10);
        const thighMesh = makeMesh(`pigeon_thigh_${side}`, thighGeo, matBody);
        legOff.add(thighMesh);
        thighGeo.dispose();

        const tarsusTopY = -0.038 * S;
        const ankleY = tarsusTopY - L.tarsusLen;
        const tarsusGeo = makeTaperedTube([
            [0, tarsusTopY, 0], [0, tarsusTopY - L.tarsusLen * 0.5, -0.012 * S], [0, ankleY, 0.008 * S]
        ], [L.rTarsus * 1.15, L.rTarsus, L.rTarsus * 0.95], 8, 7);
        const tarsusMesh = makeMesh(`pigeon_tarsus_${side}`, tarsusGeo, matFeet);
        legOff.add(tarsusMesh);
        tarsusGeo.dispose();

        const toeAngles = [-0.46, 0.0, 0.46];
        for (let tIdx = 0; tIdx < toeAngles.length; tIdx++) {
            const ang = toeAngles[tIdx];
            const tLen = (tIdx === 1 ? 0.062 : 0.048) * S;
            const tx = Math.sin(ang) * tLen;
            const tz = Math.cos(ang) * tLen;
            const toeGeo = makeTaperedTube([
                [0, ankleY + 0.004 * S, 0.006 * S],
                [tx * 0.55, ankleY - 0.006 * S, 0.006 * S + tz * 0.55],
                [tx, ankleY - 0.012 * S, 0.006 * S + tz]
            ], [L.rToe, L.rToe * 0.85, L.rToe * 0.55], 6, 6);
            legOff.add(makeMesh(`pigeon_toe_${side}_${tIdx + 1}`, toeGeo, matFeet));
            toeGeo.dispose();

            const clawGeo = makeLatheProfile([
                [0, 0], [L.rToe * 0.52, 0], [L.rToe * 0.25, 0.010 * S], [0, 0.016 * S]
            ], 6);
            const claw = makeMesh(`pigeon_claw_${side}_${tIdx + 1}`, clawGeo, matBeak);
            claw.position.set(tx, ankleY - 0.012 * S, 0.006 * S + tz);
            claw.rotation.set(Math.PI * 0.62, ang, 0);
            legOff.add(claw);
            clawGeo.dispose();
        }

        const halluxGeo = makeTaperedTube([
            [0, ankleY + 0.004 * S, 0.004 * S], [0, ankleY - 0.008 * S, -0.028 * S]
        ], [L.rToe * 0.9, L.rToe * 0.55], 5, 6);
        legOff.add(makeMesh(`pigeon_hallux_${side}`, halluxGeo, matFeet));
        halluxGeo.dispose();
    }

    // 8. Macro Asymmetric Hero Accent: Courier Harness, Wax-Sealed Dispatch Pouch & Leg Capsule
    if (hasCourierGear) {
        const strapPts = [];
        const strapSegs = 14;
        for (let i = 0; i <= strapSegs; i++) {
            const u = i / strapSegs;
            const ang = (u * 2 - 1) * Math.PI;
            const zSample = Math.cos(ang) * (L.halfL * 0.28) - 0.01 * S;
            strapPts.push(torsoSpec.evalSurfaceAt(zSample, ang, 0.006 * S));
        }
        const harnessGeo = makeTaperedTube(strapPts, 0.012 * S, 20, 6, { closed: true, profile: 'strap', aspect: 0.42 });
        bodyOffset.add(makeMesh('pigeon_courier_harness', harnessGeo, matLeather));
        harnessGeo.dispose();

        const pouchFrame = torsoSpec.evalSurfaceFrameAt(-L.halfL * 0.24, 68 * Math.PI / 180, 0.006 * S);
        const pouchGroup = mountPivotAtLocal('courier_pouch_anchor', bodyOffset, pouchFrame.pos);
        pouchGroup.rotation.set(0.14, 0.35, -0.58);

        const pouchGeo = makeRoundedBox(0.044 * S, 0.072 * S, 0.088 * S, 0.010 * S, { segments: 2 });
        const pouchMesh = makeMesh('pigeon_dispatch_pouch', pouchGeo, matLeather);
        pouchMesh.position.set(0.016 * S, 0, 0);
        pouchGroup.add(pouchMesh);
        pouchGeo.dispose();

        const flapGeo = makeRoundedBox(0.014 * S, 0.044 * S, 0.092 * S, 0.004 * S, { segments: 2 });
        const flapMesh = makeMesh('pigeon_dispatch_flap', flapGeo, matLeather);
        flapMesh.position.set(0.036 * S, 0.012 * S, 0);
        pouchGroup.add(flapMesh);
        flapGeo.dispose();

        const claspGeo = makeRoundedBox(0.012 * S, 0.018 * S, 0.022 * S, 0.003 * S, { segments: 2 });
        const claspMesh = makeMesh('pigeon_dispatch_clasp', claspGeo, matBrass);
        claspMesh.position.set(0.042 * S, -0.012 * S, 0);
        pouchGroup.add(claspMesh);
        claspGeo.dispose();

        mountSurfaceDecal('pigeon_dispatch_seal_decal', flapMesh, matCourierSeal, [0.034 * S, 0.034 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
        });

        // Right-leg brass message capsule + glowing dispatch beacon bead
        const capY = -0.038 * S - L.tarsusLen * 0.52;
        const capGeo = makeLatheProfile([
            [0, -0.028 * S], [L.rCapsule, -0.026 * S], [L.rCapsule, 0.026 * S], [0, 0.028 * S]
        ], 10);
        const capMesh = makeMesh('pigeon_leg_capsule', capGeo, matBrass);
        capMesh.position.set(-L.rTarsus - L.rCapsule * 0.58, capY, -0.006 * S);
        capMesh.rotation.z = 0.14;
        legOffsets.r.add(capMesh);
        capGeo.dispose();

        const capBandGeo = makeLatheProfile([
            [0, -0.014 * S], [L.rTarsus * 1.48, -0.014 * S], [L.rTarsus * 1.48, 0.014 * S], [0, 0.014 * S]
        ], 10);
        const capBand = makeMesh('pigeon_leg_strap_r', capBandGeo, matLeather);
        capBand.position.set(0, capY, -0.006 * S);
        legOffsets.r.add(capBand);
        capBandGeo.dispose();

        const beaconGeo = makeFaceted(new THREE.OctahedronGeometry(L.rBead, 0));
        const beaconMesh = makeMesh('pigeon_dispatch_beacon', beaconGeo, matGlow, false);
        beaconMesh.position.set(-L.rTarsus - L.rCapsule * 0.58, capY + 0.032 * S, -0.006 * S);
        legOffsets.r.add(beaconMesh);

        // Left-leg simple brass identification band
        const idRingGeo = makeLatheProfile([
            [0, -0.009 * S], [L.rTarsus * 1.42, -0.009 * S], [L.rTarsus * 1.42, 0.009 * S], [0, 0.009 * S]
        ], 10);
        const idRing = makeMesh('pigeon_id_ring_l', idRingGeo, matBrass);
        idRing.position.set(0, capY - 0.012 * S, -0.004 * S);
        legOffsets.l.add(idRing);
        idRingGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('head_top', headPivot, [0, L.craniumH * 0.55, L.headLen * 0.14], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.012 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath', 'prop_small'] });
    addSocket('back_mount', bodyOffset, [0, L.chestRy * 0.94, -0.02 * S], [0, Math.PI, 0], { accepts: ['backpack', 'prop_small'] });

    addAutoCollider(torsoMesh, { name: 'col_pigeon_body', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });
    addAutoCollider(wingChains.l.elbowPivot, { name: 'col_pigeon_wing_l', type: 'box', parentNode: wingChains.l.elbowPivot, layer: 'creature' });
    addAutoCollider(wingChains.r.elbowPivot, { name: 'col_pigeon_wing_r', type: 'box', parentNode: wingChains.r.elbowPivot, layer: 'creature' });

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
            foldedWidth: Number((L.chestRx * 2.4).toFixed(4))
        }
    });
}
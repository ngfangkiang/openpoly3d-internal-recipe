// Asset: bat_wing_gargoyle | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (aquatic_flyer) | Rig: aquatic_flyer | Vinyl Chibi Gothic Gargoyle
// Features: 3-stage Z-fold bat_dragon skinned wings, sculpted draconic head/jaw, horned crown, taloned limbs, barbed tail.

export const meta = {
    id: 'bat_wing_gargoyle',
    name: 'Bat Wing Gargoyle',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'foldable_wings', 'gothic_guardian'],
    sceneTags: ['gargoyle', 'bat', 'wings', 'gothic', 'fantasy', 'stone', 'flyer', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_slate', options: ['cathedral_slate', 'obsidian_fiend', 'mossy_relic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpanScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 0.8, step: 0.2 },
        hornCrownStyle: { type: 'select', group: 'structure', default: 'curved_ram', options: ['curved_ram', 'spiked_diadem', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cathedral Sentinel', values: { colorway: 'cathedral_slate', accentColor: '', wingSpanScale: 1.0, foldAmount: 0.0, hornCrownStyle: 'curved_ram', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Perched Relic', values: { colorway: 'mossy_relic', accentColor: '', wingSpanScale: 0.8, foldAmount: 0.6, hornCrownStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Obsidian Overlord', values: { colorway: 'obsidian_fiend', accentColor: '', wingSpanScale: 1.25, foldAmount: 0.0, hornCrownStyle: 'spiked_diadem', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Nocturnal Awakening', values: { colorway: 'obsidian_fiend', accentColor: '#FF3B6B', wingSpanScale: 1.05, foldAmount: 0.2, hornCrownStyle: 'curved_ram', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crowned Swooper', values: { colorway: 'cathedral_slate', accentColor: '#00E5FF', wingSpanScale: 1.15, foldAmount: 0.4, hornCrownStyle: 'spiked_diadem', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gothic_cathedral_pillar', 'stone_gargoyle_perch', 'obsidian_wyvern_wings', 'arcane_moon_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeCurvedPatch, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        createCreatureTorsoSpec, buildCreatureNeck, buildCreatureTail,
        makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        makeSculptedPawOrHoof, makeBackMountWingChain, makeSkinnedWingMembrane,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_slate', 'obsidian_fiend', 'mossy_relic'], 'cathedral_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanScale = clamp(options.wingSpanScale, 0.8, 1.25, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 0.8, 0.0);
    const hornCrownStyle = pick(options.hornCrownStyle, ['curved_ram', 'spiked_diadem', 'none'], 'curved_ram');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpanScale, foldAmount, hornCrownStyle, nightMode, scale: S });

    const PALETTES = {
        cathedral_slate: { stone: '#68707C', trim: '#434A54', membrane: '#4C4356', horn: '#D8CEBE', iron: '#3A414A', glow: '#FF9E2C' },
        obsidian_fiend: { stone: '#363A44', trim: '#232730', membrane: '#752736', horn: '#C9BEB0', iron: '#4B525E', glow: '#FF3B6B' },
        mossy_relic: { stone: '#737D73', trim: '#4B544A', membrane: '#485B56', horn: '#DDD8C8', iron: '#5B6358', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: 0.96 * S,
        halfL: 0.48 * S,
        chestRx: 0.25 * S,
        chestRy: 0.24 * S,
        headLen: 0.40 * S,
        craniumW: 0.28 * S,
        craniumH: 0.24 * S,
        humerusLen: 0.36 * S * wingSpanScale,
        radiusLen: 0.44 * S * wingSpanScale,
        manusLen: 0.48 * S * wingSpanScale,
        tailLen: 0.68 * S
    });

    const matStone = makeMat('mat_gargoyle_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matDarkStone = makeMat('mat_gargoyle_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.04, microKind: 'stone'
    });
    const matMembrane = makeMat('mat_gargoyle_membrane', 'organic_skin', {
        color: pal.membrane, roughness: 0.72, metalness: 0.02, microKind: 'leather', side: THREE.DoubleSide
    });
    const matHorn = makeMat('mat_gargoyle_horn', 'organic_skin', {
        color: pal.horn, roughness: 0.52, metalness: 0.04, microKind: 'horn_bone'
    });
    const matIron = makeMat('mat_gargoyle_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matGlow = makeMat('mat_gargoyle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const runeDecalMat = makeCanvasDecal('mat_gargoyle_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.42;
        ctx.fillStyle = '#2B303A';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.62);
        ctx.lineTo(cx + rad * 0.46, cy + rad * 0.38);
        ctx.lineTo(cx - rad * 0.46, cy + rad * 0.38);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy + rad * 0.06, rad * 0.16, 0, Math.PI * 2);
        ctx.fillStyle = glowHex;
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.38, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.2 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.2, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gargoyle_stone) matByName.mat_gargoyle_stone.color.set(p.stone);
        if (matByName.mat_gargoyle_trim) matByName.mat_gargoyle_trim.color.set(p.trim);
        if (matByName.mat_gargoyle_membrane) matByName.mat_gargoyle_membrane.color.set(p.membrane);
        if (matByName.mat_gargoyle_horn) matByName.mat_gargoyle_horn.color.set(p.horn);
        if (matByName.mat_gargoyle_iron) matByName.mat_gargoyle_iron.color.set(p.iron);
        if (matByName.mat_gargoyle_glow) {
            matByName.mat_gargoyle_glow.color.set(g);
            setDayEmissive(matByName.mat_gargoyle_glow, g, 0.35);
            setNightEmissive(matByName.mat_gargoyle_glow, g, 1.55);
        }
        if (matByName.mat_gargoyle_rune_decal) {
            setDayEmissive(matByName.mat_gargoyle_rune_decal, g, 0.25);
            setNightEmissive(matByName.mat_gargoyle_rune_decal, g, 1.2);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-25, 25] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.26, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.68, 0.56, 0.04 * S, {
        dorsalRidge: 0.14, sternalKeel: 0.18,
        muscleProfile: { pectoralBulge: 0.12, ribFluting: 0.08, flankTuck: 0.10, haunchFlare: 0.12 }
    });
    const torsoMesh = markNamedPart(makeMesh('gargoyle_torso', torsoSpec.makeTorsoGeo(), matStone));
    bodyOffset.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.45);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.48);

    const chestPlateGeo = makeCurvedPatch(sFront.rx * 1.32, 0.24 * S, 0.016 * S, 1 / (sFront.rx * 1.15), 0, { oval: 0.78 });
    const chestPlate = markNamedPart(makeMesh('gargoyle_chest_plate', chestPlateGeo, matDarkStone));
    chestPlate.rotation.x = Math.PI * 0.52;
    chestPlate.position.set(0, sFront.botY + 0.008 * S, L.halfL * 0.36);
    bodyOffset.add(chestPlate);
    chestPlateGeo.dispose();

    const medallionGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.012 * S, 2, 2.5);
    const medallion = makeMesh('gargoyle_chest_medallion', medallionGeo, matIron);
    medallion.position.set(0, sFront.botY - 0.004 * S, L.halfL * 0.40);
    medallion.rotation.x = 0.08;
    bodyOffset.add(medallion);
    mountSurfaceDecal('gargoyle_chest_rune', medallion, runeDecalMat, [0.085 * S, 0.085 * S], {
        face: '-y', shape: 'circle', surfaceOffset: 0.0045
    });
    medallionGeo.dispose();

    const spineZs = [0.34, 0.18, 0.02, -0.14, -0.30];
    for (let i = 0; i < spineZs.length; i++) {
        const zPos = L.halfL * spineZs[i];
        const sl = torsoSpec.evalAtZ(zPos);
        const hSp = (0.075 - i * 0.006) * S;
        const spineGeo = makeTaperedTube([[0, -0.018 * S, 0], [0, hSp, -0.036 * S]], [0.024 * S, 0.005 * S], 6, 5);
        const sp = makeMesh(`gargoyle_dorsal_spine_${i + 1}`, spineGeo, matDarkStone);
        sp.position.set(0, sl.topY - 0.008 * S, zPos);
        bodyOffset.add(sp);
        spineGeo.dispose();
    }

    const shacklePts = [];
    for (let k = 0; k <= 8; k++) {
        const ang = (28 + k * 14) * Math.PI / 180;
        shacklePts.push(torsoSpec.evalSurfaceAt(L.halfL * 0.46, ang, 0.008 * S));
    }
    const strapGeo = makeTaperedTube(shacklePts, 0.016 * S, 12, 6, { profile: 'strap', aspect: 0.65 });
    bodyOffset.add(markNamedPart(makeMesh('gargoyle_shoulder_shackle_strap', strapGeo, matIron)));
    strapGeo.dispose();
    for (let c = 0; c < 3; c++) {
        const linkPos = torsoSpec.evalSurfaceAt(L.halfL * 0.42, (98 + c * 10) * Math.PI / 180, 0.024 * S);
        const linkGeo = makeRoundedBox(0.034 * S, 0.048 * S, 0.018 * S, 0.007 * S, 2, 2.4);
        const link = makeMesh(`gargoyle_chain_link_${c + 1}`, linkGeo, matIron);
        link.position.set(linkPos[0] + 0.014 * S, linkPos[1] - c * 0.034 * S, linkPos[2]);
        link.rotation.set(0.15 * c, 0.4 * (c % 2), -0.25);
        bodyOffset.add(link);
        linkGeo.dispose();
    }

    const neck = buildCreatureNeck(torsoSpec, bodyOffset, matStone, {
        scale: S, zNeck: L.halfL * 0.78, embedChest: 0.05 * S, embedHead: 0.04 * S,
        neckH: 0.22 * S, neckFwd: 0.16 * S, rBase: L.chestRy * 0.56, rMid: 0.115 * S, rTip: 0.095 * S,
        craniumW: L.craniumW, craniumH: L.craniumH, boneCount: 3
    });
    if (neck) {
        markNamedPart(neck.neckPivot);
        for (const u of [0.28, 0.62]) {
            const np = neck.evalNeckSurfaceAt(u, 0, 0.004 * S);
            const crestGeo = makeTaperedTube([[0, -0.012 * S, 0], [0, 0.055 * S, -0.032 * S]], [0.020 * S, 0.005 * S], 6, 5);
            const crest = makeMesh(`gargoyle_neck_ridge_${Math.round(u * 100)}`, crestGeo, matDarkStone);
            crest.position.set(np.localPos[0], np.localPos[1], np.localPos[2]);
            np.bone.add(crest);
            crestGeo.dispose();
        }
    }

    const headParent = neck ? neck.tipBone : bodyOffset;
    const headAnchor = neck ? neck.headAnchorLocal : [0, 0.14 * S, L.halfL - 0.03 * S];
    const headPivot = markNamedPart(makeBonePivot('head_pivot', headParent, headAnchor, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-40, 40], z: [-18, 18] }
    }));

    const headSpec = {
        headProfile: 'draconic', headLen: L.headLen,
        craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: 0.18 * S, snoutH: 0.13 * S, snoutDrop: 0.03 * S,
        browRidge: 0.15, cheekboneFlare: 0.14
    };
    const headMesh = markNamedPart(makeMesh('gargoyle_head', makeCreatureHeadLoft(headSpec), matStone));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matStone, trim: matDarkStone, horn: matHorn, teeth: matHorn
    }, {
        archetypeRole: 'draconic', irisColor: glowHex, pupilShape: 'slit',
        browFierceness: 0.85, fangPairs: 2, jawOpenRatio: 0.18
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.28, sgn * 72, -0.015 * S);
        const earPts2D = [
            [0, 0], [0.055 * S, 0.04 * S], [0.072 * S, 0.14 * S],
            [0.035 * S, 0.22 * S], [-0.015 * S, 0.16 * S], [-0.038 * S, 0.06 * S]
        ];
        const earGeo = makeBeveledExtrude(earPts2D, 0.022 * S, 0.005 * S, { cornerRadius: 0.008 * S, bevelSegments: 2 });
        const ear = markNamedPart(makeMesh(`gargoyle_bat_ear_${side}`, earGeo, matStone));
        ear.position.set(earPt[0], earPt[1], earPt[2]);
        ear.rotation.set(-0.22, sgn * 0.42, -sgn * 0.48);
        headPivot.add(ear);
        earGeo.dispose();

        const innerGeo = makeBeveledExtrude(
            [[0, 0.02 * S], [0.034 * S, 0.05 * S], [0.044 * S, 0.13 * S], [0.018 * S, 0.17 * S], [-0.012 * S, 0.08 * S]],
            0.010 * S, 0.002 * S
        );
        const innerEar = makeMesh(`gargoyle_ear_inner_${side}`, innerGeo, matMembrane);
        innerEar.position.set(earPt[0] + sgn * 0.006 * S, earPt[1] + 0.006 * S, earPt[2] + 0.012 * S);
        innerEar.rotation.copy(ear.rotation);
        headPivot.add(innerEar);
        innerGeo.dispose();
    }

    if (hornCrownStyle === 'curved_ram') {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hBase = evalCreatureHeadPoint(headSpec, 0.22, sgn * 36, -0.016 * S);
            const hornGeo = makeTaperedTube([
                hBase,
                [hBase[0] + sgn * 0.07 * S, hBase[1] + 0.10 * S, hBase[2] - 0.06 * S],
                [hBase[0] + sgn * 0.14 * S, hBase[1] + 0.14 * S, hBase[2] - 0.16 * S],
                [hBase[0] + sgn * 0.11 * S, hBase[1] + 0.07 * S, hBase[2] - 0.24 * S]
            ], [0.036 * S, 0.028 * S, 0.018 * S, 0.006 * S], 12, 8);
            headPivot.add(markNamedPart(makeMesh(`gargoyle_horn_${side}`, hornGeo, matHorn)));
            hornGeo.dispose();
        }
    } else if (hornCrownStyle === 'spiked_diadem') {
        const crownPt = evalCreatureHeadPoint(headSpec, 0.34, 0, -0.008 * S);
        const bandGeo = makeCurvedPatch(L.craniumW * 0.86, 0.052 * S, 0.014 * S, 1 / (L.craniumW * 0.56), 0, { oval: 0.2 });
        const band = markNamedPart(makeMesh('gargoyle_diadem_band', bandGeo, matIron));
        band.position.set(0, crownPt[1] + 0.012 * S, crownPt[2] - 0.02 * S);
        band.rotation.x = -0.35;
        headPivot.add(band);
        bandGeo.dispose();
        for (const [idx, az] of [-36, 0, 36].entries()) {
            const spPt = evalCreatureHeadPoint(headSpec, 0.30, az, -0.006 * S);
            const isCenter = az === 0;
            const spGeo = makeTaperedTube([[0, 0, 0], [Math.sin(az * Math.PI / 180) * 0.04 * S, (isCenter ? 0.13 : 0.095) * S, -0.04 * S]], [isCenter ? 0.022 * S : 0.017 * S, 0.004 * S], 6, 5);
            const sp = makeMesh(`gargoyle_crown_spike_${idx + 1}`, spGeo, matIron);
            sp.position.set(spPt[0], spPt[1], spPt[2]);
            headPivot.add(sp);
            spGeo.dispose();
        }
        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0));
        const gem = makeMesh('gargoyle_crown_gem', gemGeo, matGlow, false);
        gem.position.set(0, crownPt[1] + 0.022 * S, crownPt[2] + 0.004 * S);
        headPivot.add(gem);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapPt = torsoSpec.evalSurfaceAt(L.halfL * 0.34, sgn * (54 * Math.PI / 180), -0.025 * S);
        const flankPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.42, sgn * (86 * Math.PI / 180), -0.015 * S);
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body', wingType: 'bat_dragon', scale: S,
            scapulaPos: scapPt, flankAnchorInHub: flankPt,
            humerusLength: L.humerusLen, radiusLength: L.radiusLen, manusLength: L.manusLen,
            foldAmount
        });

        const shCap = makeMesh(`wing_shoulder_armor_${side}`, makeRoundedBox(0.095 * S, 0.085 * S, 0.090 * S, 0.022 * S, 2, 2.5), matDarkStone);
        shCap.position.set(sgn * 0.025 * S, 0.02 * S, 0);
        chain.shoulderHost.add(shCap);

        chain.shoulderHost.add(markNamedPart(makeMesh(
            `wing_humerus_${side}`,
            makeTaperedTube([[0, 0, 0], chain.humerusEndLocal], [0.034 * S, 0.026 * S], 10, 8),
            matStone
        )));

        const elKnuckle = makeMesh(`wing_elbow_knuckle_${side}`, makeRoundedBox(0.068 * S, 0.064 * S, 0.064 * S, 0.018 * S, 2, 2.5), matDarkStone);
        chain.elbowHost.add(elKnuckle);
        chain.elbowHost.add(markNamedPart(makeMesh(
            `wing_radius_${side}`,
            makeTaperedTube([[0, 0, 0], chain.radiusEndLocal], [0.026 * S, 0.019 * S], 10, 8),
            matStone
        )));

        const wrKnuckle = makeMesh(`wing_wrist_knuckle_${side}`, makeRoundedBox(0.058 * S, 0.056 * S, 0.056 * S, 0.016 * S, 2, 2.5), matDarkStone);
        const wrThumbClaw = makeMesh(
            `wing_thumb_claw_${side}`,
            makeTaperedTube([[0, 0, 0], [sgn * 0.025 * S, 0.055 * S, 0.055 * S], [sgn * 0.018 * S, 0.032 * S, 0.115 * S]], [0.018 * S, 0.012 * S, 0.004 * S], 8, 6),
            matHorn
        );
        chain.wristHost.add(wrKnuckle, wrThumbClaw);

        chain.wristHost.add(markNamedPart(makeMesh(
            `wing_manus_${side}`,
            makeTaperedTube([[0, 0, 0], chain.manusEndLocal], [0.019 * S, 0.008 * S], 10, 8),
            matStone
        )));

        let fIdx = 0;
        for (const spar of chain.fingerSparsInWrist) {
            if (spar.isLeadingEdge) continue;
            fIdx++;
            chain.wristHost.add(makeMesh(
                `wing_finger_spar_${fIdx}_${side}`,
                makeTaperedTube([spar.start, spar.end], [0.014 * S, 0.005 * S], 8, 6),
                matDarkStone
            ));
        }

        makeSkinnedWingMembrane(`wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            scallopDepth: 0.22, camber: 0.036, billow: 0.024, curvesInRootBoneSpace: true, receiveShadow: false
        });

        addCollider({
            name: `col_wing_${side}`, type: 'box', parentNode: chain.elbowPivot,
            center: [chain.radiusEndLocal[0] * 0.5, chain.radiusEndLocal[1] * 0.5, chain.radiusEndLocal[2] * 0.5 - 0.14 * S],
            halfExtents: [L.radiusLen * 0.65, 0.08 * S, 0.30 * S], layer: 'creature'
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fOrig = torsoSpec.evalSurfaceAt(L.halfL * 0.44, sgn * (122 * Math.PI / 180), -0.02 * S);
        const foreArmGeo = makeTaperedTube([
            fOrig,
            [fOrig[0] + sgn * 0.06 * S, fOrig[1] - 0.15 * S, fOrig[2] + 0.05 * S],
            [fOrig[0] + sgn * 0.04 * S, fOrig[1] - 0.26 * S, fOrig[2] + 0.14 * S]
        ], [0.062 * S, 0.048 * S, 0.038 * S], 10, 8);
        bodyOffset.add(makeMesh(`gargoyle_forelimb_${side}`, foreArmGeo, matStone));
        foreArmGeo.dispose();

        const forePaw = makeSculptedPawOrHoof(`gargoyle_fore_talon_${side}`, 'reptile_talon', {
            primary: matStone, claw: matHorn, trimDark: matDarkStone
        }, { scale: 0.78 * S });
        forePaw.position.set(fOrig[0] + sgn * 0.04 * S, fOrig[1] - 0.27 * S, fOrig[2] + 0.15 * S);
        forePaw.rotation.set(0.55, sgn * 0.15, 0);
        bodyOffset.add(forePaw);

        const hOrig = torsoSpec.evalSurfaceAt(-L.halfL * 0.44, sgn * (118 * Math.PI / 180), -0.02 * S);
        const hindGeo = makeTaperedTube([
            hOrig,
            [hOrig[0] + sgn * 0.07 * S, hOrig[1] - 0.14 * S, hOrig[2] - 0.06 * S],
            [hOrig[0] + sgn * 0.05 * S, hOrig[1] - 0.28 * S, hOrig[2] + 0.02 * S]
        ], [0.072 * S, 0.052 * S, 0.040 * S], 10, 8);
        bodyOffset.add(makeMesh(`gargoyle_hindlimb_${side}`, hindGeo, matStone));
        hindGeo.dispose();

        const hindPaw = makeSculptedPawOrHoof(`gargoyle_hind_talon_${side}`, 'reptile_talon', {
            primary: matStone, claw: matHorn, trimDark: matDarkStone
        }, { scale: 0.84 * S });
        hindPaw.position.set(hOrig[0] + sgn * 0.05 * S, hOrig[1] - 0.29 * S, hOrig[2] + 0.03 * S);
        hindPaw.rotation.set(0.42, sgn * 0.12, 0);
        bodyOffset.add(hindPaw);

        if (side === 'l') {
            const cuffGeo = makeRoundedBox(0.095 * S, 0.046 * S, 0.095 * S, 0.016 * S, 2, 2.4);
            const cuff = makeMesh('gargoyle_ankle_shackle_l', cuffGeo, matIron);
            cuff.position.set(hOrig[0] + 0.05 * S, hOrig[1] - 0.24 * S, hOrig[2] + 0.01 * S);
            bodyOffset.add(cuff);
            cuffGeo.dispose();
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matStone, {
        scale: S, style: 'terrestrial', name: 'gargoyle_tail',
        length: L.tailLen, rMid: 0.054 * S, rTip: 0.024 * S, boneCount: 3, bonePrefix: 'tail'
    });
    if (tailRes) {
        markNamedPart(tailRes.tailPivot);
        for (const b of tailRes.bones) {
            registerJoint(b, { role: 'tail_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-35, 35] } });
        }
        const spadePts = [
            [0, 0.025 * S], [0.078 * S, -0.05 * S], [0.045 * S, -0.08 * S],
            [0, -0.175 * S], [-0.045 * S, -0.08 * S], [-0.078 * S, -0.05 * S]
        ];
        const spadeGeo = makeBeveledExtrude(spadePts, 0.022 * S, 0.006 * S, { cornerRadius: 0.006 * S, bevelSegments: 2 });
        const spade = markNamedPart(makeMesh('gargoyle_tail_spade', spadeGeo, matDarkStone));
        spade.rotation.x = Math.PI * 0.5;
        spade.position.set(0, 0, -0.015 * S);
        tailRes.tipBone.add(spade);
        spadeGeo.dispose();

        const tailGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0));
        const tailGem = makeMesh('gargoyle_tail_rune_stud', tailGemGeo, matGlow, false);
        tailGem.position.set(0, 0.014 * S, -0.065 * S);
        tailRes.tipBone.add(tailGem);
    }

    addSocket('head_top', headPivot, [0, 0.16 * S, 0.06 * S], [0, 0, 0], { accepts: ['hat', 'helmet', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.03 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('back_mount', bodyOffset, [0, sMid.topY + 0.02 * S, 0], [0, Math.PI, 0], { accepts: ['vfx_status'] });

    addCollider({
        name: 'col_gargoyle_torso', type: 'capsule', axis: 'z', parentNode: bodyOffset,
        center: [0, (sRear.cy + sFront.cy) * 0.5, 0], radius: L.chestRx * 1.15, height: L.len * 1.15, layer: 'creature'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(((L.chestRx + L.humerusLen + L.radiusLen + L.manusLen) * 2).toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number((L.chestRx * 2.4).toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}
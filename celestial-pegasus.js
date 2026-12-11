// Asset: celestial_pegasus | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (quadruped_creature) | Feathered Winged Mount with Barding & Tack
export const meta = {
    id: 'celestial_pegasus',
    name: 'Celestial Pegasus',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'flying_mount', 'equippable_sockets'],
    sceneTags: ['pegasus', 'mount', 'winged_horse', 'mythology', 'fantasy', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'celestial_ivory', options: ['celestial_ivory', 'aurora_sapphire', 'obsidian_eclipse'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.24, step: 0.06 },
        wingFold: { type: 'number', group: 'structure', default: 0.28, min: 0.0, max: 0.85, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Celestial Ivory', values: { colorway: 'celestial_ivory', accentColor: '', wingSpan: 1.0, wingFold: 0.28, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Foal', values: { colorway: 'celestial_ivory', accentColor: '', wingSpan: 0.82, wingFold: 0.75, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Olympian War-Pegasus', values: { colorway: 'aurora_sapphire', accentColor: '#FFD166', wingSpan: 1.24, wingFold: 0.05, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Eclipse', values: { colorway: 'obsidian_eclipse', accentColor: '#00E5FF', wingSpan: 1.06, wingFold: 0.18, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Perched Courier', values: { colorway: 'aurora_sapphire', accentColor: '#FF9E2C', wingSpan: 1.12, wingFold: 0.60, armorTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'olympian_lance', 'sky_sanctuary_arch', 'celestial_saddlebag'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeBackMountWingChain, buildAvianWingPlumage,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeSmoothBlob, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['celestial_ivory', 'aurora_sapphire', 'obsidian_eclipse'], 'celestial_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 0.82, 1.24, 1.0);
    const wingFold = clamp(options.wingFold, 0.0, 0.85, 0.28);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, wingFold, armorTier, nightMode, scale: S });

    const PALETTES = {
        celestial_ivory: {
            coat: '#F3EFE6', belly: '#FFF9EE', feather: '#FFFFFF', covert: '#EDE4D3', tip: '#E3B958',
            mane: '#E6D6B8', leather: '#5E3D26', cloth: '#2B5EA8', armor: '#DFB14B', hoof: '#C9A86A',
            iris: '#2F81F7', gem: '#38BDF8'
        },
        aurora_sapphire: {
            coat: '#DCE8F7', belly: '#F2F7FF', feather: '#EEF6FF', covert: '#B8D2F0', tip: '#59A6FF',
            mane: '#9CC5F4', leather: '#3A324A', cloth: '#1F3E7A', armor: '#D6DDE8', hoof: '#7D95B8',
            iris: '#5B21B6', gem: '#00E5FF'
        },
        obsidian_eclipse: {
            coat: '#292E3B', belly: '#3D4457', feather: '#32384A', covert: '#474F66', tip: '#7F5AF0',
            mane: '#1E222E', leather: '#2E2326', cloth: '#5B216E', armor: '#A8B3C4', hoof: '#525B70',
            iris: '#00E5FF', gem: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.celestial_ivory;
    const gemHex = resolveHex(accentColor, pal.gem);

    const bodyLen = 1.48 * S;
    const L = strictLayout({
        S,
        wingSpan,
        wingFold,
        armorTier,
        len: bodyLen,
        halfL: bodyLen * 0.5,
        chestRx: 0.29 * S,
        chestRy: 0.33 * S,
        hipY: 0.90 * S,
        frontZ: bodyLen * 0.33,
        rearZ: -bodyLen * 0.33,
        wingZ: bodyLen * 0.22,
        saddleZ: -0.02 * S,
        headLen: 0.47 * S,
        neckH: 0.58 * S,
        neckFwd: 0.35 * S,
        headPitch: 0.84,
        wingHumerus: 0.44 * S * wingSpan,
        wingRadius: 0.52 * S * wingSpan,
        wingManus: 0.40 * S * wingSpan
    });

    const matCoat = makeMat('mat_pegasus_coat', 'organic_skin', { color: pal.coat, roughness: 0.48, metalness: 0.04, microKind: 'hide_wrinkle' });
    const matBelly = makeMat('mat_pegasus_belly', 'organic_skin', { color: pal.belly, roughness: 0.52, metalness: 0.02 });
    const matFeather = makeMat('mat_pegasus_feather', 'primary_surface', { color: pal.feather, roughness: 0.56, metalness: 0.04, microKind: 'cloth_fold' });
    const matCovert = makeMat('mat_pegasus_covert', 'secondary_trim', { color: pal.covert, roughness: 0.62, metalness: 0.04 });
    const matTip = makeMat('mat_pegasus_tip', 'cloth_accent', { color: pal.tip, roughness: 0.36, metalness: 0.28, hdrMetalness: 0.55 });
    const matMane = makeMat('mat_pegasus_mane', 'cloth_accent', { color: pal.mane, roughness: 0.66, metalness: 0.02 });
    const matLeather = makeMat('mat_pegasus_leather', 'secondary_trim', { color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_pegasus_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matHoof = makeMat('mat_pegasus_hoof', 'stone_mineral', { color: pal.hoof, roughness: 0.34, metalness: 0.18, hdrMetalness: 0.42 });
    const matArmor = makeMat('mat_pegasus_armor', 'metal_hardware', { color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matGem = makeMat('mat_pegasus_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_pegasus_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = pal.cloth;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.armor;
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.fillStyle = pal.armor;
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang - 0.14) * r * 0.34, cy + Math.sin(ang - 0.14) * r * 0.34);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.78, cy + Math.sin(ang) * r * 0.78);
            ctx.lineTo(cx + Math.cos(ang + 0.14) * r * 0.34, cy + Math.sin(ang + 0.14) * r * 0.34);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.24, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.celestial_ivory;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_pegasus_coat) matByName.mat_pegasus_coat.color.set(p.coat);
        if (matByName.mat_pegasus_belly) matByName.mat_pegasus_belly.color.set(p.belly);
        if (matByName.mat_pegasus_feather) matByName.mat_pegasus_feather.color.set(p.feather);
        if (matByName.mat_pegasus_covert) matByName.mat_pegasus_covert.color.set(p.covert);
        if (matByName.mat_pegasus_tip) matByName.mat_pegasus_tip.color.set(p.tip);
        if (matByName.mat_pegasus_mane) matByName.mat_pegasus_mane.color.set(p.mane);
        if (matByName.mat_pegasus_leather) matByName.mat_pegasus_leather.color.set(p.leather);
        if (matByName.mat_pegasus_cloth) matByName.mat_pegasus_cloth.color.set(p.cloth);
        if (matByName.mat_pegasus_hoof) matByName.mat_pegasus_hoof.color.set(p.hoof);
        if (matByName.mat_pegasus_armor) matByName.mat_pegasus_armor.color.set(p.armor);
        if (matByName.mat_pegasus_gem) {
            matByName.mat_pegasus_gem.color.set(g);
            setDayEmissive(matByName.mat_pegasus_gem, g, 0.22);
            setNightEmissive(matByName.mat_pegasus_gem, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.86, 0.94, 0.045 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.04,
        sternalKeel: 0.14,
        bellyFlat: 0.06,
        muscleProfile: { pectoralBulge: 0.12, ribFluting: 0.04, flankTuck: 0.10, haunchFlare: 0.10 }
    });
    const torsoMesh = markNamedPart(makeMesh('pegasus_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);
    const sWing = torsoSpec.evalAtZ(L.wingZ);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.15, L.len * 0.56, 0.012 * S, 1.35, 0.22, { segX: 6, segY: 3, oval: 0.85 });
    const bellyPatch = makeMesh('pegasus_belly_patch', bellyGeo, matBelly);
    bellyPatch.position.set(0, sMid.botY + 0.012 * S, 0.02 * S);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: 0.205 * S,
        craniumH: 0.225 * S,
        snoutW: 0.11 * S,
        snoutH: 0.115 * S,
        snoutDrop: 0.036 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, zNeck: L.halfL * 0.82, name: 'pegasus_neck',
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.165 * S, rMid: 0.128 * S, rTip: 0.092 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    const maneUs = [0.14, 0.28, 0.42, 0.56, 0.70, 0.84];
    for (const [idx, u] of maneUs.entries()) {
        const info = neckRes.evalNeckAt(u, -0.012 * S);
        const lockLen = (0.19 - idx * 0.014) * S;
        const sideSway = (idx % 2 === 0 ? 1 : -1) * 0.018 * S;
        const lockGeo = makeTaperedTube(
            [[0, 0, 0], [sideSway * 0.5, 0.025 * S, -lockLen * 0.48], [sideSway, -0.045 * S, -lockLen]],
            [0.036 * S, 0.044 * S, 0.012 * S],
            5, 6, { profile: 'ribbon', aspect: 0.58, normalHint: [0, 1, 0] }
        );
        const lockMesh = makeMesh(`pegasus_mane_${idx + 1}`, lockGeo, matMane);
        lockMesh.position.set(...info.localPos);
        info.bone.add(lockMesh);
        lockGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('pegasus_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);
    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matCoat, trim: matMane, nostril: matLeather }, {
        faceHost: headOffset, archetypeRole: 'equine_horse', irisColor: pal.iris, pupilShape: 'horizontal', hasArticulatedJaw: false
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalCreatureHeadPoint(headSpec, 0.16, sgn * 48, -0.014 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earBase, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 25], z: [-20, 20] }
        }));
        const earOff = makeBoneOffset(earPivot, `ear_${side}_offset`, [-L.headPitch * 0.78, sgn * 0.18, sgn * 0.14], [0, 0, 0], { isPreview: false });
        const earGeo = makeLatheProfile([[0, 0], [0.030 * S, 0.015 * S], [0.034 * S, 0.065 * S], [0.018 * S, 0.125 * S], [0, 0.148 * S]], 8, [0.72, 1.0, 0.52]);
        earOff.add(makeMesh(`pegasus_ear_${side}`, earGeo, matCoat));
        earGeo.dispose();
    }

    const forelockPt = evalCreatureHeadPoint(headSpec, 0.22, 0, -0.008 * S);
    const forelockGeo = makeTaperedTube(
        [[0, 0, 0], [0.012 * S, 0.022 * S, 0.055 * S], [0.026 * S, -0.012 * S, 0.115 * S]],
        [0.030 * S, 0.026 * S, 0.008 * S],
        5, 6, { profile: 'ribbon', aspect: 0.55, normalHint: [0, 1, 0] }
    );
    const forelockMesh = makeMesh('pegasus_forelock', forelockGeo, matMane);
    forelockMesh.position.set(...forelockPt);
    headOffset.add(forelockMesh);
    forelockGeo.dispose();

    const browGemPt = evalCreatureHeadPoint(headSpec, 0.34, 0, (armorTier >= 2 ? 0.036 : 0.012) * S);
    const browGemGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, scaleX: 0.75, scaleY: 1.15, scaleZ: 0.65 });
    const browGem = makeMesh('pegasus_brow_gem', browGemGeo, matGem);
    browGem.position.set(...browGemPt);
    headOffset.add(browGem);
    browGemGeo.dispose();

    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.24, tEnd: 0.86, clearance: 0.012 * S, spanAngleDeg: 74, thickness: 0.012 * S, crestHeight: 0.010 * S
        });
        headOffset.add(markNamedPart(makeMesh('pegasus_chamfron', chamfronGeo, matArmor)));
    }
    if (armorTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const finGeo = makeTaperedTube(
                [[0, 0, 0], [sgn * 0.048 * S, 0.042 * S, -0.022 * S], [sgn * 0.088 * S, 0.095 * S, -0.058 * S]],
                [0.012 * S, 0.016 * S, 0.005 * S],
                5, 6, { profile: 'ribbon', aspect: 0.45, normalHint: [0, 1, 0] }
            );
            const fin = makeMesh(`pegasus_diadem_${side}`, finGeo, matArmor);
            fin.position.set(browGemPt[0] + sgn * 0.016 * S, browGemPt[1], browGemPt[2] - 0.006 * S);
            headOffset.add(fin);
            finGeo.dispose();
        }
    }

    if (armorTier >= 1) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pTop = evalCreatureHeadPoint(headSpec, 0.24, sgn * 72, 0.008 * S);
            const pMid = evalCreatureHeadPoint(headSpec, 0.56, sgn * 76, 0.008 * S);
            const pBit = [sgn * 0.068 * S, -0.036 * S, L.headLen * 0.72];
            const strapGeo = makeTaperedTube([pTop, pMid, pBit], 0.010 * S, 6, 5, { profile: 'strap', aspect: 0.45 });
            headOffset.add(makeMesh(`pegasus_bridle_strap_${side}`, strapGeo, matLeather));
            strapGeo.dispose();

            const bitRingGeo = makeLatheProfile([[0.018 * S, -0.005 * S], [0.026 * S, 0], [0.018 * S, 0.005 * S], [0.014 * S, 0], [0.018 * S, -0.005 * S]], 10);
            const bitRing = makeMesh(`pegasus_bit_ring_${side}`, bitRingGeo, matArmor);
            bitRing.position.set(...pBit);
            bitRing.rotation.z = Math.PI * 0.5;
            headOffset.add(bitRing);
            bitRingGeo.dispose();
        }
    }

    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyPivot, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S * wingSpan,
            scapulaPos: [sgn * (sWing.rx * 0.66), sWing.cy + sWing.ry * 0.60, L.wingZ],
            humerusLength: L.wingHumerus,
            radiusLength: L.wingRadius,
            manusLength: L.wingManus,
            foldAmount: wingFold
        });
        wingChains[side] = chain;
        registerJoint(chain.shoulderPivot, {
            role: 'wing_flap', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 30], y: [-45, 45], z: [-55, 65] }
        });
        registerJoint(chain.elbowPivot, {
            role: 'wing_fold', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-60, 60], z: [-35, 35] }
        });
        registerJoint(chain.wristPivot, {
            role: 'wing_tip', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-50, 50], z: [-30, 30] }
        });

        buildAvianWingPlumage(chain, {
            primary: matFeather, covert: matCovert, tip: matTip, frame: matCoat
        }, {
            scale: S * wingSpan,
            style: 'avian_organic',
            scapularCount: 4,
            secondaryCount: 6,
            primaryCount: 6
        });

        if (armorTier >= 3) {
            const wpGeo = makeCurvedPatch(0.16 * S, 0.22 * S, 0.014 * S, 1.4, 0.6, { segX: 6, segY: 4, oval: 0.78 });
            const wp = makeMesh(`pegasus_wing_pauldron_${side}`, wpGeo, matArmor);
            wp.position.set(sgn * 0.08 * S, 0.04 * S, 0.02 * S);
            wp.rotation.set(0.22, sgn * 0.35, -sgn * 0.42);
            chain.shoulderHost.add(wp);
            wpGeo.dispose();
        }
    }

    const deg = Math.PI / 180;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -19;
        const lowerX = isFront ? -14 : 40;
        const ankleX = isFront ? -10 : -21;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = isFront ? sFront : sRear;
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: 0.105 * S,
                rJoint: 0.068 * S,
                rEnd: 0.050 * S,
                chubbyFlare: 0.18,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.72), originY, zPos],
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

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', { primary: matCoat, claw: matHoof }, { scale: S });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);

            const fetlockGeo = makeTaperedTube(
                [[0, 0.04 * S, -0.022 * S], [0, -0.02 * S, -0.055 * S], [0, -0.06 * S, -0.078 * S]],
                [0.022 * S, 0.020 * S, 0.006 * S],
                4, 5, { profile: 'ribbon', aspect: 0.55, normalHint: [0, 1, 0] }
            );
            const fetlock = makeMesh(`pegasus_fetlock_${prefix}${side}`, fetlockGeo, matCovert);
            fetlock.position.set(...leg.footLocalPos);
            leg.ankleBone.add(fetlock);
            fetlockGeo.dispose();

            if (armorTier >= 2) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.22, yEndFrac: 0.82,
                    clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
                });
                leg.lowerAttachFrame.add(makeMesh(`pegasus_greave_${prefix}${side}`, greaveGeo, matArmor));
            }
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matMane, {
        scale: S, style: 'terrestrial', name: 'pegasus_tail', zAttach: -L.halfL * 0.82,
        points: [[0, 0, 0], [0, -0.14 * S, -0.18 * S], [0, -0.44 * S, -0.26 * S], [0, -0.64 * S, -0.22 * S]],
        radii: [0.048 * S, 0.078 * S, 0.062 * S, 0.020 * S], boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    if (armorTier >= 2) {
        const claspGeo = makeRoundedBox(0.11 * S, 0.055 * S, 0.075 * S, 0.014 * S, 1, 2.4);
        const clasp = makeMesh('pegasus_tail_clasp', claspGeo, matArmor);
        clasp.position.set(0, -0.02 * S, -0.04 * S);
        tailRes.bones[0].add(clasp);
        claspGeo.dispose();
    }

    if (armorTier >= 1) {
        const blanketGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.21 * S, L.saddleZ + 0.19 * S, {
            thickness: 0.020 * S, clearance: 0.008 * S, spanAngleDeg: 112
        });
        bodyPivot.add(markNamedPart(makeMesh('pegasus_saddle_blanket', blanketGeo, matCloth)));

        const saddleGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.17 * S, L.saddleZ + 0.15 * S, {
            thickness: 0.018 * S, clearance: 0.028 * S, spanAngleDeg: 82
        });
        bodyPivot.add(markNamedPart(makeMesh('pegasus_saddle', saddleGeo, matLeather)));

        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.16 * S, 0, 0.048 * S);
        const pommelGeo = makeRoundedBox(0.20 * S, 0.065 * S, 0.055 * S, 0.018 * S, 2, 2.4);
        const pommel = makeMesh('pegasus_pommel', pommelGeo, matArmor);
        pommel.position.set(...pommelPt);
        bodyPivot.add(pommel);
        pommelGeo.dispose();

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.17 * S, 0, 0.052 * S);
        const cantleGeo = makeRoundedBox(0.24 * S, 0.078 * S, 0.060 * S, 0.020 * S, 2, 2.4);
        const cantle = makeMesh('pegasus_cantle', cantleGeo, matLeather);
        cantle.position.set(...cantlePt);
        cantle.rotation.x = -0.24;
        bodyPivot.add(cantle);
        cantleGeo.dispose();

        buildSaddleBedroll('pegasus_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matArmor }, {
            scale: S, zCenter: L.saddleZ - 0.25 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        const bagFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.23 * S, 1.05, 0.032 * S);
        const bagGeo = makeRoundedBox(0.088 * S, 0.16 * S, 0.20 * S, 0.022 * S, 2, 2.3);
        const bagMesh = makeMesh('pegasus_satchel_l', bagGeo, matLeather);
        bagMesh.position.set(...bagFrame.pos);
        bagMesh.rotation.set(...bagFrame.rotLongitudinal);
        bodyPivot.add(bagMesh);
        bagGeo.dispose();
        mountSurfaceDecal('pegasus_satchel_crest', bagMesh, matCrestDecal, [0.11 * S, 0.11 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    if (armorTier >= 2) {
        const sChest = torsoSpec.evalAtZ(L.halfL * 0.78);
        const peytralGeo = makeCurvedPatch(sChest.rx * 1.65, sChest.ry * 0.85, 0.016 * S, 1.65, 0.55, { segX: 8, segY: 4, oval: 0.82 });
        const peytral = markNamedPart(makeMesh('pegasus_peytral', peytralGeo, matArmor));
        peytral.position.set(0, sChest.cy - sChest.ry * 0.12, L.halfL * 0.86);
        peytral.rotation.x = 0.24;
        bodyPivot.add(peytral);
        peytralGeo.dispose();

        const medGeo = makeLatheProfile([[0, -0.010 * S], [0.068 * S, -0.010 * S], [0.072 * S, 0], [0.064 * S, 0.012 * S], [0, 0.014 * S]], 12);
        const medMesh = makeMesh('pegasus_chest_medallion', medGeo, matArmor);
        medMesh.position.set(0, sChest.cy - sChest.ry * 0.14, L.halfL * 0.895);
        medMesh.rotation.x = Math.PI * 0.5 + 0.24;
        bodyPivot.add(medMesh);
        medGeo.dispose();
        mountSurfaceDecal('pegasus_chest_emblem', medMesh, matCrestDecal, [0.105 * S, 0.105 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });
    }

    if (armorTier >= 3) {
        const crupperGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.72, L.saddleZ - 0.24 * S, {
            thickness: 0.014 * S, clearance: 0.014 * S, spanAngleDeg: 102
        });
        bodyPivot.add(markNamedPart(makeMesh('pegasus_croup_barding', crupperGeo, matArmor)));
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (armorTier >= 1 ? 0.048 : 0.016) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.025 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.05 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const strapGeo = makeRoundedBox(0.022 * S, 0.26 * S, 0.032 * S, 0.006 * S, 1, 2.4);
        const strapMesh = makeMesh(`stirrup_strap_${side}`, strapGeo, matLeather);
        strapMesh.position.set(0, -0.13 * S, 0);
        stPivot.add(strapMesh);
        strapGeo.dispose();

        const ironGeo = makeRoundedBox(0.034 * S, 0.095 * S, 0.092 * S, 0.012 * S, 1, 2.6);
        const ironMesh = makeMesh(`stirrup_iron_${side}`, ironGeo, matArmor);
        ironMesh.position.set(0, -0.30 * S, 0);
        stPivot.add(ironMesh);
        ironGeo.dispose();

        addSocket(`stirrup_${side}`, stPivot, [0, -0.34 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.068 * S, -0.036 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['reins_anchor'] });
        addSocket(`saddlebag_${side}`, bodyPivot, [sgn * (sMid.rx + 0.04 * S), sMid.cy + 0.02 * S, L.saddleZ - 0.23 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }
    addSocket('head_top', headOffset, [0, 0.14 * S, 0.06 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.06 * S, L.headLen * 0.85], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_pegasus_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_pegasus_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });
    addAutoCollider(wingChains.l.shoulderPivot, { name: 'col_pegasus_wing_l', type: 'box', parentNode: wingChains.l.shoulderPivot, layer: 'creature' });
    addAutoCollider(wingChains.r.shoulderPivot, { name: 'col_pegasus_wing_r', type: 'box', parentNode: wingChains.r.shoulderPivot, layer: 'creature' });

    const totalWingSpan = (sWing.rx * 1.32 + (L.wingHumerus + L.wingRadius + L.wingManus) * 2 * (1 - wingFold * 0.55));

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - 0.08 * S).toFixed(4)),
            frontLegLength: Number((L.hipY - 0.08 * S).toFixed(4)),
            rearLegLength: Number((L.hipY - 0.08 * S).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.34 * S).toFixed(4)),
            wingSpan: Number(totalWingSpan.toFixed(4))
        }
    });
}
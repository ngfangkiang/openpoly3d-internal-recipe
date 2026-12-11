// Asset: hawk | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (aquatic_flyer) | Rig: aquatic_flyer | Pivot: center (locked)
// Features: Keel torso, 3-stage Z-fold avian plumage wings, fanned raptor tail, tucked talons, optional falconry gear

export const meta = {
    id: 'hawk',
    name: 'Red-Tailed Sky Hawk',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'raptor_glide', 'aerial_scout'],
    sceneTags: ['hawk', 'bird', 'raptor', 'avian', 'wildlife', 'flyer', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_tailed', options: ['red_tailed', 'peregrine_slate', 'golden_steppe'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        wingFold: { type: 'number', group: 'proportion', default: 0.0, min: 0.0, max: 0.65, step: 0.05 },
        hasFalconryGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Soaring Red-Tail', values: { colorway: 'red_tailed', accentColor: '', wingSpan: 1.0, wingFold: 0.0, hasFalconryGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Diving Kestrel', values: { colorway: 'peregrine_slate', accentColor: '', wingSpan: 0.80, wingFold: 0.55, hasFalconryGear: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Steppe Hawk', values: { colorway: 'golden_steppe', accentColor: '', wingSpan: 1.25, wingFold: 0.0, hasFalconryGear: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Moonlit Scout', values: { colorway: 'peregrine_slate', accentColor: '#FF9E2C', wingSpan: 1.05, wingFold: 0.10, hasFalconryGear: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Stoop Glider', values: { colorway: 'red_tailed', accentColor: '#D4A24C', wingSpan: 1.10, wingFold: 0.30, hasFalconryGear: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_eagle', 'horned_owl', 'peregrine_falcon', 'forest_stag'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, buildCreatureNeck, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        makeBackMountWingChain, buildAvianWingPlumage, buildCreatureTail, makeFeatherGeo,
        makeTaperedTube, makeCurvedPatch, makeLatheProfile, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_tailed', 'peregrine_slate', 'golden_steppe'], 'red_tailed');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 0.80, 1.25, 1.0);
    const wingFold = clamp(options.wingFold, 0.0, 0.65, 0.0);
    const hasFalconryGear = options.hasFalconryGear !== undefined ? Boolean(options.hasFalconryGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, wingFold, hasFalconryGear, nightMode, scale: S });

    const PALETTES = {
        red_tailed: {
            plumage: '#7A4B2E',
            primary: '#5C3620',
            darkPlume: '#3A2318',
            breast: '#F2E5CF',
            tail: '#B84B2A',
            head: '#6B4229',
            cere: '#E8B838',
            beak: '#3D3B3C',
            leather: '#5A3A22',
            brass: '#D4A24C',
            glow: '#FF9E2C'
        },
        peregrine_slate: {
            plumage: '#465466',
            primary: '#323D4D',
            darkPlume: '#222A36',
            breast: '#ECEFF2',
            tail: '#3B4859',
            head: '#28313E',
            cere: '#F0C43E',
            beak: '#333840',
            leather: '#4B3224',
            brass: '#C9A85C',
            glow: '#00E5FF'
        },
        golden_steppe: {
            plumage: '#8F6434',
            primary: '#6B4722',
            darkPlume: '#3F2B17',
            breast: '#F5E4C3',
            tail: '#A66E2E',
            head: '#B88948',
            cere: '#E6AE2E',
            beak: '#363435',
            leather: '#613920',
            brass: '#E0B252',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.red_tailed;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: 0.68 * S,
        halfL: 0.34 * S,
        chestRx: 0.145 * S,
        chestRy: 0.165 * S,
        neckH: 0.16 * S,
        neckFwd: 0.13 * S,
        headLen: 0.22 * S,
        craniumW: 0.155 * S,
        craniumH: 0.145 * S,
        snoutW: 0.088 * S,
        snoutH: 0.082 * S,
        humerusLen: 0.26 * wingSpan * S,
        radiusLen: 0.34 * wingSpan * S,
        manusLen: 0.36 * wingSpan * S,
        tailBaseLen: 0.19 * S,
        tailFanLen: 0.34 * S,
        rThigh: 0.056 * S,
        rTarsus: 0.017 * S,
        rBell: 0.020 * S,
        rClasp: 0.036 * S,
        hasFalconryGear
    });

    const matPlumage = makeMat('mat_hawk_plumage', 'primary_surface', { color: pal.plumage, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matPrimary = makeMat('mat_hawk_primary', 'primary_surface', { color: pal.primary, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold' });
    const matDarkPlume = makeMat('mat_hawk_dark_plume', 'secondary_trim', { color: pal.darkPlume, roughness: 0.72, metalness: 0.03, microKind: 'cloth_fold' });
    const matBreast = makeMat('mat_hawk_breast', 'organic_skin', { color: pal.breast, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matTail = makeMat('mat_hawk_tail', 'cloth_accent', { color: pal.tail, roughness: 0.70, metalness: 0.02, microKind: 'cloth_fold' });
    const matHead = makeMat('mat_hawk_head', 'organic_skin', { color: pal.head, roughness: 0.66, metalness: 0.02, microKind: 'cloth_fold' });
    const matCere = makeMat('mat_hawk_cere', 'organic_skin', { color: pal.cere, roughness: 0.46, metalness: 0.04, microKind: 'scales' });
    const matBeak = makeMat('mat_hawk_beak', 'secondary_trim', { color: pal.beak, roughness: 0.28, metalness: 0.08, microKind: 'horn_bone' });
    const matTalon = makeMat('mat_hawk_talon', 'secondary_trim', { color: '#242224', roughness: 0.22, metalness: 0.12, microKind: 'horn_bone' });
    const matLeather = makeMat('mat_hawk_leather', 'cloth_accent', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_hawk_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_hawk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_hawk_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#3A2318';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F2C96B';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F2C96B';
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.24);
        ctx.lineTo(cx + w * 0.24, cy + h * 0.06);
        ctx.lineTo(cx + w * 0.08, cy + h * 0.02);
        ctx.lineTo(cx, cy + h * 0.24);
        ctx.lineTo(cx - w * 0.08, cy + h * 0.02);
        ctx.lineTo(cx - w * 0.24, cy + h * 0.06);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.48 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_tailed;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hawk_plumage) matByName.mat_hawk_plumage.color.set(p.plumage);
        if (matByName.mat_hawk_primary) matByName.mat_hawk_primary.color.set(p.primary);
        if (matByName.mat_hawk_dark_plume) matByName.mat_hawk_dark_plume.color.set(p.darkPlume);
        if (matByName.mat_hawk_breast) matByName.mat_hawk_breast.color.set(p.breast);
        if (matByName.mat_hawk_tail) matByName.mat_hawk_tail.color.set(p.tail);
        if (matByName.mat_hawk_head) matByName.mat_hawk_head.color.set(p.head);
        if (matByName.mat_hawk_cere) matByName.mat_hawk_cere.color.set(p.cere);
        if (matByName.mat_hawk_beak) matByName.mat_hawk_beak.color.set(p.beak);
        if (matByName.mat_hawk_leather) matByName.mat_hawk_leather.color.set(p.leather);
        if (matByName.mat_hawk_brass) matByName.mat_hawk_brass.color.set(p.brass);
        if (matByName.mat_hawk_glow) {
            matByName.mat_hawk_glow.color.set(g);
            setDayEmissive(matByName.mat_hawk_glow, g, 0.18);
            setNightEmissive(matByName.mat_hawk_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-30, 30] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.24, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.74, 0.52, 0.02 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.18, bellyFlat: 0.10
    });
    const torsoMesh = markNamedPart(makeMesh('hawk_torso', torsoSpec.makeTorsoGeo(), matPlumage));
    bodyOffset.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0.02 * S);
    const breastGeo = makeCurvedPatch(sMid.rx * 1.48, L.len * 0.62, 0.011 * S, 1 / (sMid.rx * 1.02), 0, { oval: 0.88 });
    const breastMesh = makeMesh('hawk_breast_bib', breastGeo, matBreast);
    breastMesh.rotation.x = Math.PI * 0.5;
    breastMesh.position.set(0, sMid.botY + 0.004 * S, 0.04 * S);
    bodyOffset.add(breastMesh);
    breastGeo.dispose();

    const mantleGeo = makeCurvedPatch(sMid.rx * 1.38, L.len * 0.56, 0.010 * S, -1 / (sMid.rx * 1.06), 0, { oval: 0.84 });
    const mantleMesh = makeMesh('hawk_dorsal_mantle', mantleGeo, matDarkPlume);
    mantleMesh.rotation.x = -Math.PI * 0.5;
    mantleMesh.position.set(0, sMid.topY - 0.002 * S, -0.02 * S);
    bodyOffset.add(mantleMesh);
    mantleGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const zRump = -L.halfL * (0.36 + i * 0.16);
        const sRump = torsoSpec.evalAtZ(zRump);
        const fGeo = makeFeatherGeo(0.16 * S, 0.072 * S, 0.010 * S, { droop: 0.012 * S, style: 'avian_organic' });
        const fMesh = makeMesh(`hawk_rump_covert_${i}`, fGeo, i === 1 ? matTail : matDarkPlume);
        fMesh.position.set((i - 1) * 0.036 * S, sRump.topY + 0.006 * S, zRump);
        fMesh.rotation.set(-0.08, Math.PI + (i - 1) * 0.18, 0);
        bodyOffset.add(fMesh);
        fGeo.dispose();
    }

    const neckRes = buildCreatureNeck(torsoSpec, bodyOffset, matPlumage, {
        scale: S, zNeck: L.halfL * 0.80, neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.54, rMid: L.chestRy * 0.44, rTip: L.chestRy * 0.36,
        craniumW: L.craniumW, craniumH: L.craniumH, boneCount: 3,
        name: 'hawk_neck', pivotName: 'neck_pivot', bonePrefix: 'neck'
    });
    markNamedPart(neckRes.neckPivot);

    for (const u of [0.22, 0.48, 0.72]) {
        const pt = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.004 * S);
        const ruffGeo = makeSmoothBlob(0.036 * S, { scaleX: 1.35, scaleY: 0.65, scaleZ: 0.72, amp: 0.06 });
        const ruff = makeMesh(`hawk_throat_ruff_${Math.round(u * 100)}`, ruffGeo, matBreast);
        ruff.position.set(pt.localPos[0], pt.localPos[1], pt.localPos[2]);
        ruff.rotation.x = pt.rotX;
        pt.bone.add(ruff);
        ruffGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, neckRes.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeOffsetGroup(headPivot, 'head_offset', [0.22, 0, 0], [0, 0, 0]);

    const headSpec = {
        headProfile: 'avian_raptor', headLen: L.headLen,
        craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: L.snoutW, snoutH: L.snoutH, snoutDrop: 0.025 * S
    };
    const headMesh = markNamedPart(makeMesh('hawk_head', makeCreatureHeadLoft(headSpec), matHead));
    headOffset.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matHead, trim: matBeak, horn: matBeak, trimDark: matTalon
    }, {
        faceHost: headOffset, archetypeRole: 'avian_raptor', irisColor: glowHex, pupilShape: 'round', browFierceness: 0.80
    });

    const cerePt = evalCreatureHeadPoint(headSpec, 0.66, 0, -0.006 * S);
    const cereGeo = makeSmoothBlob(0.036 * S, { scaleX: 1.15, scaleY: 0.88, scaleZ: 0.92, amp: 0.04 });
    const cereMesh = makeMesh('hawk_cere', cereGeo, matCere);
    cereMesh.position.set(cerePt[0], cerePt[1] - 0.008 * S, cerePt[2]);
    headOffset.add(cereMesh);
    cereGeo.dispose();

    const beakStart = [0, cerePt[1] - 0.006 * S, cerePt[2] + 0.010 * S];
    const beakGeo = makeTaperedTube([
        beakStart,
        [0, beakStart[1] - 0.006 * S, beakStart[2] + 0.052 * S],
        [0, beakStart[1] - 0.032 * S, beakStart[2] + 0.088 * S],
        [0, beakStart[1] - 0.068 * S, beakStart[2] + 0.094 * S]
    ], [0.030 * S, 0.024 * S, 0.014 * S, 0.003 * S], 10, 7, { normalHint: [0, 1, 0], aspect: 1.18 });
    headOffset.add(makeMesh('hawk_hooked_beak', beakGeo, matBeak));
    beakGeo.dispose();

    for (const sgn of [-1, 1]) {
        const browPt = evalCreatureHeadPoint(headSpec, 0.56, sgn * 48, 0.002 * S);
        const browGeo = makeTaperedTube([
            [browPt[0] - sgn * 0.014 * S, browPt[1] + 0.006 * S, browPt[2] - 0.022 * S],
            [browPt[0], browPt[1] + 0.010 * S, browPt[2] + 0.006 * S],
            [browPt[0] - sgn * 0.012 * S, browPt[1] + 0.002 * S, browPt[2] + 0.034 * S]
        ], [0.009 * S, 0.013 * S, 0.008 * S], 8, 6);
        headOffset.add(makeMesh(`hawk_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matDarkPlume));
        browGeo.dispose();
    }

    for (let i = 0; i < 3; i++) {
        const cPt = evalCreatureHeadPoint(headSpec, 0.24 + i * 0.07, (i - 1) * 18, -0.008 * S);
        const cGeo = makeFeatherGeo((0.11 - i * 0.012) * S, 0.036 * S, 0.008 * S, { droop: 0.014 * S, style: 'avian_organic' });
        const cMesh = makeMesh(`hawk_crest_plume_${i}`, cGeo, i === 1 ? matDarkPlume : matHead);
        cMesh.position.set(cPt[0], cPt[1], cPt[2]);
        const asymTilt = i === 0 ? 0.09 : (rand() - 0.5) * 0.06;
        cMesh.rotation.set(0.24, Math.PI + (i - 1) * 0.14 + asymTilt, 0);
        headOffset.add(cMesh);
        cGeo.dispose();
    }

    const wings = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const shPt = torsoSpec.evalSurfaceAt(L.halfL * 0.36, sgn * (62 * Math.PI / 180), -0.022 * S);
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body', wingType: 'avian', scale: S, archScale: wingSpan,
            scapulaPos: shPt, humerusLength: L.humerusLen, radiusLength: L.radiusLen,
            manusLength: L.manusLen, foldAmount: wingFold
        });
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);

        buildAvianWingPlumage(chain, {
            primary: matPrimary, covert: matPlumage, secondary: matPlumage,
            tip: matDarkPlume, frame: matDarkPlume
        }, {
            scale: S, style: 'avian_organic', scapularCount: 4, secondaryCount: 7, primaryCount: 7, chordScale: 1.05
        });

        addAutoCollider(chain.elbowPivot, { name: `col_hawk_wing_${side}`, type: 'box', parentNode: chain.elbowPivot, layer: 'creature' });
        wings[side] = chain;
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matPlumage, {
        scale: S, style: 'terrestrial', name: 'hawk_tail_base',
        length: L.tailBaseLen, rBase: L.chestRx * 0.44, rMid: L.chestRx * 0.30, rTip: L.chestRx * 0.18,
        boneCount: 2, bonePrefix: 'tail', pivotName: 'tail_pivot'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_rudder', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-20, 20] } });
    }

    const fanCount = 7;
    for (let i = 0; i < fanCount; i++) {
        const frac = (i / (fanCount - 1)) * 2 - 1;
        const yaw = frac * 0.48;
        const fLen = L.tailFanLen * (1.0 - Math.abs(frac) * 0.14);
        const fGeo = makeFeatherGeo(fLen, 0.068 * S, 0.009 * S, { droop: 0.015 * S, style: 'avian_organic' });
        const fMesh = makeMesh(`hawk_tail_feather_${i}`, fGeo, matTail);
        fMesh.position.set(frac * 0.016 * S, (i % 2 === 0 ? 0.005 : -0.003) * S, 0.032 * S);
        fMesh.rotation.set(0.06, Math.PI + yaw, 0);
        tailRes.tipBone.add(fMesh);
        fGeo.dispose();

        const tipBandGeo = makeFeatherGeo(fLen * 0.24, 0.062 * S, 0.011 * S, { droop: 0.004 * S, style: 'avian_organic' });
        const tipBand = makeMesh(`hawk_tail_band_${i}`, tipBandGeo, matDarkPlume);
        tipBand.position.set(frac * 0.016 * S - Math.sin(yaw) * fLen * 0.72, (i % 2 === 0 ? 0.007 : -0.001) * S - 0.010 * S, 0.032 * S - Math.cos(yaw) * fLen * 0.72);
        tipBand.rotation.set(0.08, Math.PI + yaw, 0);
        tailRes.tipBone.add(tipBand);
        tipBandGeo.dispose();
    }

    const legOffsets = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.22, sgn * (138 * Math.PI / 180), -0.025 * S);
        const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}_pivot`, bodyOffset, hipPt, {
            role: 'raptor_talon_leg', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 35], z: [-15, 15] }
        }));
        const legOffset = makeOffsetGroup(legPivot, `leg_${side}_offset`, [0.68, 0, sgn * 0.08], [0, 0, 0]);
        legOffsets[side] = legOffset;

        const thighGeo = makeLatheProfile([
            [0, 0.02 * S], [L.rThigh * 0.92, 0.01 * S], [L.rThigh, -0.05 * S],
            [L.rThigh * 0.62, -0.12 * S], [L.rTarsus * 1.15, -0.15 * S], [0, -0.15 * S]
        ], 10);
        legOffset.add(makeMesh(`hawk_thigh_${side}`, thighGeo, matBreast));
        thighGeo.dispose();

        const tarsusGeo = makeTaperedTube([
            [0, -0.13 * S, 0], [0, -0.20 * S, 0.012 * S], [0, -0.25 * S, 0.004 * S]
        ], [L.rTarsus * 1.05, L.rTarsus * 0.88, L.rTarsus * 0.96], 8, 7);
        legOffset.add(makeMesh(`hawk_tarsus_${side}`, tarsusGeo, matCere));
        tarsusGeo.dispose();

        const toeAngles = [-0.42, 0, 0.42];
        for (let t = 0; t < toeAngles.length; t++) {
            const ang = toeAngles[t];
            const tx = Math.sin(ang);
            const tz = Math.cos(ang);
            const toeGeo = makeTaperedTube([
                [0, -0.245 * S, 0.004 * S],
                [tx * 0.036 * S, -0.268 * S, 0.004 * S + tz * 0.036 * S],
                [tx * 0.052 * S, -0.298 * S, 0.004 * S + tz * 0.048 * S]
            ], [0.009 * S, 0.007 * S, 0.004 * S], 6, 5);
            legOffset.add(makeMesh(`hawk_toe_${side}_${t}`, toeGeo, matCere));
            toeGeo.dispose();

            const clawGeo = makeTaperedTube([
                [tx * 0.048 * S, -0.292 * S, 0.004 * S + tz * 0.045 * S],
                [tx * 0.056 * S, -0.318 * S, 0.004 * S + tz * 0.044 * S],
                [tx * 0.046 * S, -0.332 * S, 0.004 * S + tz * 0.028 * S]
            ], [0.0055 * S, 0.004 * S, 0.0012 * S], 6, 5);
            legOffset.add(makeMesh(`hawk_claw_${side}_${t}`, clawGeo, matTalon));
            clawGeo.dispose();
        }

        const halluxGeo = makeTaperedTube([
            [0, -0.248 * S, 0.002 * S],
            [0, -0.276 * S, -0.032 * S],
            [0, -0.308 * S, -0.022 * S]
        ], [0.008 * S, 0.006 * S, 0.0015 * S], 6, 5);
        legOffset.add(makeMesh(`hawk_hallux_${side}`, halluxGeo, matTalon));
        halluxGeo.dispose();
    }

    if (L.hasFalconryGear) {
        const strapPts = [];
        for (let i = 0; i <= 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            const zS = L.halfL * (0.28 + 0.14 * Math.cos(ang));
            strapPts.push(torsoSpec.evalSurfaceAt(zS, ang, 0.008 * S));
        }
        const harnessGeo = makeTaperedTube(strapPts, 0.014 * S, 24, 6, { profile: 'strap', aspect: 0.45, closed: true });
        bodyOffset.add(makeMesh('hawk_falconry_harness', harnessGeo, matLeather));
        harnessGeo.dispose();

        const claspPt = torsoSpec.evalSurfaceAt(L.halfL * 0.34, -0.45, 0.010 * S);
        const claspGeo = makeLatheProfile([
            [0, -0.007 * S], [L.rClasp, -0.007 * S], [L.rClasp, 0.007 * S], [0, 0.007 * S]
        ], 14);
        const claspMesh = makeMesh('hawk_chest_medallion', claspGeo, matBrass);
        claspMesh.position.set(claspPt[0], claspPt[1], claspPt[2]);
        claspMesh.rotation.set(0.35, -0.42, -0.38);
        bodyOffset.add(claspMesh);
        claspGeo.dispose();
        mountSurfaceDecal('hawk_medallion_decal', claspMesh, decalCrest, [L.rClasp * 1.72, L.rClasp * 1.72], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });

        const gemGeo = makeSmoothBlob(0.014 * S, { scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, amp: 0.03 });
        const gemMesh = makeMesh('hawk_beacon_gem', gemGeo, matGlow, false);
        gemMesh.position.set(claspPt[0] - 0.032 * S, claspPt[1] - 0.018 * S, claspPt[2] + 0.014 * S);
        bodyOffset.add(gemMesh);
        gemGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0, -0.014 * S], [L.rTarsus * 1.38, -0.014 * S], [L.rTarsus * 1.38, 0.014 * S], [0, 0.014 * S]
        ], 12);
        const bandMesh = makeMesh('hawk_falconry_band_l', bandGeo, matBrass);
        bandMesh.position.set(0, -0.215 * S, 0.008 * S);
        legOffsets.l.add(bandMesh);
        bandGeo.dispose();

        const bellGeo = makeSmoothBlob(L.rBell, { scaleX: 1.0, scaleY: 1.05, scaleZ: 1.0, amp: 0.03 });
        const bellMesh = makeMesh('hawk_falconry_bell_l', bellGeo, matBrass);
        bellMesh.position.set(L.rTarsus * 1.55, -0.222 * S, 0.002 * S);
        legOffsets.l.add(bellMesh);
        bellGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const jessGeo = makeTaperedTube([
                [0, -0.225 * S, 0.002 * S],
                [sgn * 0.018 * S, -0.245 * S, -0.068 * S],
                [sgn * 0.030 * S, -0.258 * S, -0.145 * S]
            ], [0.008 * S, 0.006 * S, 0.004 * S], 8, 5, { profile: 'strap', aspect: 0.4 });
            legOffsets[side].add(makeMesh(`hawk_jess_strap_${side}`, jessGeo, matLeather));
            jessGeo.dispose();
        }
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.62, 0.02 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.03 * S, L.headLen * 0.85], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('back_mount', bodyOffset, [0, sMid.topY + 0.012 * S, 0], [0, Math.PI, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(bodyOffset, { name: 'col_hawk_body', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });

    const totalWingSpan = (L.chestRx * 2) + 2 * (L.humerusLen + L.radiusLen + L.manusLen) * (1 - wingFold * 0.52);

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(totalWingSpan.toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            tailLength: Number((L.tailBaseLen + L.tailFanLen).toFixed(4))
        }
    });
}
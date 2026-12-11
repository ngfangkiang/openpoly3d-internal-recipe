// Asset: giant_monarch_butterfly | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (aquatic_flyer) | Unified vinyl_chibi Giant Monarch Butterfly
// Rig: body_pivot -> head_pivot (+ antennae), wing_l/r_pivot, wing_hind_l/r_pivot, tail_1..3_bone, leg_l/r1..3_pivot

export const meta = {
    id: 'giant_monarch_butterfly',
    name: 'Giant Monarch Butterfly',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'pollinator_mount', 'wing_flap'],
    sceneTags: ['insect', 'butterfly', 'monarch', 'flyer', 'creature', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_monarch', options: ['classic_monarch', 'royal_morpho', 'luna_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.92, min: 0.78, max: 1.12, step: 0.06 },
        wingSpan: { type: 'number', group: 'proportion', default: 1.90, min: 1.50, max: 2.40, step: 0.15 },
        wingStyle: { type: 'select', group: 'structure', default: 'monarch_classic', options: ['monarch_classic', 'swallowtail_crest', 'crowned_emperor'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Monarch',
            values: { colorway: 'classic_monarch', accentColor: '', bodyLength: 0.92, wingSpan: 1.90, wingStyle: 'monarch_classic', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Meadow Flutterling',
            values: { colorway: 'luna_emerald', accentColor: '', bodyLength: 0.78, wingSpan: 1.50, wingStyle: 'monarch_classic', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Emperor Monarch',
            values: { colorway: 'classic_monarch', accentColor: '#FF9E2C', bodyLength: 1.12, wingSpan: 2.40, wingStyle: 'crowned_emperor', nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Moonlit Morpho',
            values: { colorway: 'royal_morpho', accentColor: '#00E5FF', bodyLength: 0.96, wingSpan: 2.05, wingStyle: 'swallowtail_crest', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Swallowtail Glider',
            values: { colorway: 'royal_morpho', accentColor: '#FF3B6B', bodyLength: 0.86, wingSpan: 2.15, wingStyle: 'swallowtail_crest', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['giant_atlas_beetle', 'meadow_bumblebee_mount', 'nectar_blossom_perch', 'dewdrops_lantern_flora'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureTail, makeTaperedTube, makeBeveledExtrude, makeRoundedBox,
        makeSmoothBlob, makeCurvedPatch, makeFaceted, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_monarch', 'royal_morpho', 'luna_emerald'], 'classic_monarch');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.78, 1.12, 0.92);
    const wingSpan = clamp(options.wingSpan, 1.50, 2.40, 1.90);
    const wingStyle = pick(options.wingStyle, ['monarch_classic', 'swallowtail_crest', 'crowned_emperor'], 'monarch_classic');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingSpan, wingStyle, nightMode, scale: S });

    const PALETTES = {
        classic_monarch: {
            wingMain: '#E86A17', wingTip: '#F5A623', chitin: '#23262E', velvet: '#342B28',
            cream: '#FFF6E5', gold: '#D4A24C', pollen: '#C98A32', glow: '#FF9E2C', eye: '#FF9E2C'
        },
        royal_morpho: {
            wingMain: '#2478E8', wingTip: '#54C6FF', chitin: '#1E2333', velvet: '#272D3D',
            cream: '#EEF5FB', gold: '#C8B06A', pollen: '#5A78A8', glow: '#00E5FF', eye: '#00E5FF'
        },
        luna_emerald: {
            wingMain: '#4EC486', wingTip: '#B8F07A', chitin: '#24302A', velvet: '#323F36',
            cream: '#FFF9E8', gold: '#D9B65B', pollen: '#8E7B42', glow: '#A8FF5E', eye: '#FFE066'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_monarch;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasSwallowtail = wingStyle === 'swallowtail_crest' || wingStyle === 'crowned_emperor';
    const hasRoyalCrest = wingStyle === 'crowned_emperor';

    const L = strictLayout({
        S,
        thoraxLen: bodyLength * 0.52 * S,
        halfThorax: bodyLength * 0.26 * S,
        abdomenLen: bodyLength * 0.62 * S,
        chestRx: 0.145 * S,
        chestRy: 0.155 * S,
        headLen: 0.23 * S,
        headW: 0.20 * S,
        headH: 0.19 * S,
        wingSpan: wingSpan * S,
        halfSpan: wingSpan * 0.5 * S,
        foreChord: wingSpan * 0.31 * S,
        hindSpan: wingSpan * 0.36 * S,
        hindChord: wingSpan * 0.29 * S,
        wingThick: 0.014 * S,
        wingMountX: 0.115 * S,
        wingMountY: 0.075 * S,
        forewingZ: 0.055 * S,
        hindwingZ: -0.055 * S,
        legScale: S * (bodyLength / 0.92)
    });

    const matWing = makeMat('mat_monarch_wing', 'primary_surface', {
        color: pal.wingMain, roughness: 0.46, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matChitin = makeMat('mat_monarch_chitin', 'secondary_trim', {
        color: pal.chitin, roughness: 0.34, metalness: 0.14, microKind: 'scales'
    });
    const matVelvet = makeMat('mat_monarch_velvet', 'organic_skin', {
        color: pal.velvet, roughness: 0.84, metalness: 0.02, microKind: 'cloth'
    });
    const matCream = makeMat('mat_monarch_cream', 'cloth_accent', {
        color: pal.cream, roughness: 0.54, metalness: 0.02
    });
    const matGold = makeMat('mat_monarch_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86
    });
    const matPollen = makeMat('mat_monarch_pollen', 'wood_natural', {
        color: pal.pollen, roughness: 0.76, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGlow = makeMat('mat_monarch_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const drawMonarchWingCanvas = (ctx, w, h, isHind) => {
        ctx.clearRect(0, 0, w, h);
        const grad = ctx.createLinearGradient(0, h * 0.5, w, h * 0.2);
        grad.addColorStop(0, pal.wingMain);
        grad.addColorStop(0.68, pal.wingTip);
        grad.addColorStop(1, pal.chitin);

        ctx.save();
        ctx.beginPath();
        if (!isHind) {
            ctx.moveTo(w * 0.04, h * 0.62);
            ctx.quadraticCurveTo(w * 0.24, h * 0.06, w * 0.88, h * 0.10);
            ctx.quadraticCurveTo(w * 0.99, h * 0.24, w * 0.86, h * 0.68);
            ctx.quadraticCurveTo(w * 0.64, h * 0.94, w * 0.18, h * 0.88);
            ctx.closePath();
        } else {
            ctx.moveTo(w * 0.04, h * 0.24);
            ctx.quadraticCurveTo(w * 0.44, h * 0.06, w * 0.90, h * 0.26);
            ctx.quadraticCurveTo(w * 0.96, h * 0.68, w * 0.64, h * 0.92);
            ctx.quadraticCurveTo(w * 0.28, h * 0.94, w * 0.06, h * 0.58);
            ctx.closePath();
        }
        ctx.clip();

        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = pal.chitin;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = w * 0.11;
        ctx.stroke();

        ctx.lineWidth = w * 0.032;
        const veinOrigins = isHind ? [0.08, 0.34] : [0.08, 0.56];
        const veinTargets = isHind
            ? [[0.84, 0.24], [0.88, 0.48], [0.76, 0.74], [0.54, 0.88], [0.30, 0.86]]
            : [[0.84, 0.14], [0.90, 0.32], [0.84, 0.52], [0.70, 0.72], [0.46, 0.86]];
        for (const [tx, ty] of veinTargets) {
            ctx.beginPath();
            ctx.moveTo(w * veinOrigins[0], h * veinOrigins[1]);
            ctx.quadraticCurveTo(w * (tx * 0.55), h * ((veinOrigins[1] + ty) * 0.46), w * tx, h * ty);
            ctx.stroke();
        }
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.moveTo(w * 0.36, h * (isHind ? 0.24 : 0.34));
        ctx.quadraticCurveTo(w * 0.52, h * (isHind ? 0.52 : 0.48), w * 0.42, h * (isHind ? 0.74 : 0.72));
        ctx.stroke();

        ctx.fillStyle = pal.cream;
        const spots = isHind
            ? [[0.86, 0.32], [0.88, 0.46], [0.82, 0.60], [0.72, 0.74], [0.58, 0.84], [0.42, 0.88], [0.28, 0.84]]
            : [[0.86, 0.16], [0.91, 0.28], [0.89, 0.41], [0.84, 0.54], [0.76, 0.66], [0.66, 0.76], [0.54, 0.84], [0.74, 0.22], [0.78, 0.36]];
        for (let i = 0; i < spots.length; i++) {
            const [sx, sy] = spots[i];
            const rDot = (i >= 7 ? 0.026 : 0.020) * w;
            ctx.beginPath();
            ctx.arc(w * sx, h * sy, rDot, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    };

    const matForeDecal = makeCanvasDecal('mat_monarch_fore_decal', (ctx, w, h) => drawMonarchWingCanvas(ctx, w, h, false), {
        width: 512, height: 512, roughness: 0.48, metalness: 0.03, alphaTest: 0.32, transparent: true
    });
    const matHindDecal = makeCanvasDecal('mat_monarch_hind_decal', (ctx, w, h) => drawMonarchWingCanvas(ctx, w, h, true), {
        width: 512, height: 512, roughness: 0.48, metalness: 0.03, alphaTest: 0.32, transparent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_monarch;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_monarch_wing) matByName.mat_monarch_wing.color.set(p.wingMain);
        if (matByName.mat_monarch_chitin) matByName.mat_monarch_chitin.color.set(p.chitin);
        if (matByName.mat_monarch_velvet) matByName.mat_monarch_velvet.color.set(p.velvet);
        if (matByName.mat_monarch_cream) matByName.mat_monarch_cream.color.set(p.cream);
        if (matByName.mat_monarch_gold) matByName.mat_monarch_gold.color.set(p.gold);
        if (matByName.mat_monarch_pollen) matByName.mat_monarch_pollen.color.set(p.pollen);
        if (matByName.mat_monarch_glow) {
            matByName.mat_monarch_glow.color.set(g);
            setDayEmissive(matByName.mat_monarch_glow, g, 0.35);
            setNightEmissive(matByName.mat_monarch_glow, g, 1.65);
        }
    });

    // ---- 1. Root & Thorax ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.thoraxLen, L.chestRx, L.chestRy, 0.86, 0.78, 0.02 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.10
    });
    const thoraxMesh = markNamedPart(makeMesh('monarch_thorax', torsoSpec.makeTorsoGeo({ tubularSeg: 16, radialSeg: 14 }), matVelvet));
    bodyPivot.add(thoraxMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfThorax * 0.65);
    const sRear = torsoSpec.evalAtZ(-L.halfThorax * 0.65);

    const dorsalPlateGeo = makeCurvedPatch(sMid.rx * 1.42, L.thoraxLen * 0.72, 0.016 * S, 1 / (sMid.rx * 0.95), 0.35, { oval: 0.88, segX: 8, segY: 8 });
    const dorsalPlate = makeMesh('monarch_thorax_plate', dorsalPlateGeo, matChitin);
    dorsalPlate.rotation.x = -Math.PI * 0.5;
    dorsalPlate.position.set(0, sMid.topY + 0.004 * S, 0);
    bodyPivot.add(dorsalPlate);
    dorsalPlateGeo.dispose();

    const collarGeo = makeTaperedTube(
        [[-sFront.rx * 0.85, sFront.cy + 0.01 * S, L.halfThorax * 0.72], [0, sFront.topY + 0.022 * S, L.halfThorax * 0.80], [sFront.rx * 0.85, sFront.cy + 0.01 * S, L.halfThorax * 0.72]],
        [0.028 * S, 0.036 * S, 0.028 * S], 10, 8
    );
    bodyPivot.add(makeMesh('monarch_collar_ruff', collarGeo, matVelvet));
    collarGeo.dispose();

    for (const [idx, sx] of [-0.055 * S, 0.055 * S].entries()) {
        for (const [jdx, sz] of [0.06 * S, -0.04 * S].entries()) {
            const spotGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, scaleY: 0.55 });
            const spot = makeMesh(`monarch_thorax_spot_${idx}_${jdx}`, spotGeo, matCream);
            spot.position.set(sx, sMid.topY + 0.012 * S, sz);
            bodyPivot.add(spot);
            spotGeo.dispose();
        }
    }

    if (hasRoyalCrest) {
        const crestGeo = makeBeveledExtrude([
            [-0.045 * S, 0], [-0.062 * S, 0.075 * S], [-0.018 * S, 0.052 * S],
            [0, 0.115 * S], [0.018 * S, 0.052 * S], [0.062 * S, 0.075 * S], [0.045 * S, 0]
        ], 0.024 * S, 0.005 * S, { cornerRadius: 0.004 * S, bevelSegments: 2 });
        const crest = makeMesh('monarch_royal_crest', crestGeo, matGold);
        crest.position.set(0, sMid.topY + 0.008 * S, L.halfThorax * 0.36);
        crest.rotation.x = -0.18;
        bodyPivot.add(crest);
        crestGeo.dispose();

        const crestGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0));
        const crestGem = makeMesh('monarch_crest_gem', crestGemGeo, matGlow, false);
        crestGem.position.set(0, sMid.topY + 0.058 * S, L.halfThorax * 0.42);
        bodyPivot.add(crestGem);
        crestGemGeo.dispose();
    }

    // Asymmetric hero accent: woven nectar pollen satchel on left-rear thorax flank
    const satchelAnchor = torsoSpec.evalSurfaceAt(-L.halfThorax * 0.32, 74 * Math.PI / 180, 0.010 * S);
    const satchelGeo = makeRoundedBox(0.068 * S, 0.078 * S, 0.088 * S, 0.022 * S, 2, 2.3);
    const satchel = makeMesh('monarch_pollen_satchel', satchelGeo, matPollen);
    satchel.position.set(satchelAnchor[0], satchelAnchor[1] - 0.01 * S, satchelAnchor[2]);
    satchel.rotation.set(0.10, 0.16, -0.22);
    bodyPivot.add(satchel);
    satchelGeo.dispose();

    const claspGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.032 * S, 0.005 * S, 2);
    const clasp = makeMesh('monarch_satchel_clasp', claspGeo, matGold);
    clasp.position.set(satchelAnchor[0] + 0.030 * S, satchelAnchor[1] + 0.002 * S, satchelAnchor[2]);
    bodyPivot.add(clasp);
    claspGeo.dispose();

    const nectarDropGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, scaleY: 1.25 });
    const nectarDrop = makeMesh('monarch_nectar_vial', nectarDropGeo, matGlow, false);
    nectarDrop.position.set(satchelAnchor[0] + 0.022 * S, satchelAnchor[1] + 0.044 * S, satchelAnchor[2] + 0.018 * S);
    bodyPivot.add(nectarDrop);
    nectarDropGeo.dispose();

    // ---- 2. Segmented Skinned Abdomen ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matChitin, {
        scale: S, style: 'terrestrial', name: 'monarch_abdomen',
        zAttach: -L.halfThorax * 0.78, length: L.abdomenLen,
        droopY: -0.075 * S, rBase: sRear.rx * 0.76, rMid: sRear.rx * 0.68, rTip: 0.032 * S,
        boneCount: 3, bonePrefix: 'tail', tubularSeg: 14, radialSeg: 10
    });
    markNamedPart(tailRes.tailPivot);
    for (let i = 0; i < tailRes.bones.length; i++) {
        const b = tailRes.bones[i];
        registerJoint(b, {
            role: 'abdomen_flex', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-20, 22], y: [-18, 18] }
        });
        const rBand = (0.088 - i * 0.018) * S;
        const bandGeo = new THREE.TorusGeometry(rBand, 0.008 * S, 6, 12);
        const band = makeMesh(`monarch_abdomen_ring_${i + 1}`, bandGeo, i % 2 === 0 ? matCream : matGold);
        band.position.set(0, 0, -0.045 * S);
        b.add(band);
        bandGeo.dispose();
    }

    // ---- 3. Head, Compound Eyes, Proboscis & Clubbed Antennae ----
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.035 * S, L.halfThorax - 0.025 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));
    const headSpec = {
        headProfile: 'arthropod_insect', headLen: L.headLen,
        craniumW: L.headW, craniumH: L.headH, snoutW: L.headW * 0.56, snoutH: L.headH * 0.52, snoutDrop: 0.02 * S
    };
    const headMesh = markNamedPart(makeMesh('monarch_head', makeCreatureHeadLoft(headSpec), matChitin));
    headPivot.add(headMesh);
    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matChitin, trim: matVelvet, horn: matGold }, {
        archetypeRole: 'arthropod_insect', irisColor: pal.eye
    });

    // Coiled proboscis under the snout
    const probPts = [];
    for (let k = 0; k <= 14; k++) {
        const t = k / 14;
        const ang = t * Math.PI * 2.65;
        const rSpiral = (0.056 - t * 0.036) * S;
        probPts.push([0, -0.068 * S - Math.cos(ang) * rSpiral, L.headLen * 0.44 + Math.sin(ang) * rSpiral]);
    }
    const probGeo = makeTaperedTube(probPts, [0.013 * S, 0.009 * S, 0.005 * S], 18, 6);
    headPivot.add(makeMesh('monarch_proboscis', probGeo, matGold));
    probGeo.dispose();

    // Articulated clubbed antennae
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const microYaw = (rand() - 0.5) * 0.08;
        const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, headPivot, [sgn * 0.042 * S, 0.072 * S, L.headLen * 0.30], {
            role: 'antenna_sway', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-20, 20], z: [-20, 20] }
        }));
        const antOff = makeOffsetGroup(antPivot, `antenna_${side}_offset`, { rot: [0, microYaw, 0] });
        const stalkPts = [
            [0, -0.012 * S, -0.008 * S],
            [sgn * 0.055 * S, 0.095 * S, 0.115 * S],
            [sgn * 0.125 * S, 0.165 * S, 0.245 * S],
            [sgn * 0.175 * S, 0.195 * S, 0.345 * S]
        ];
        const stalkGeo = makeTaperedTube(stalkPts, [0.009 * S, 0.006 * S, 0.006 * S, 0.008 * S], 12, 6);
        antOff.add(makeMesh(`monarch_antenna_stalk_${side}`, stalkGeo, matChitin));
        stalkGeo.dispose();

        const clubGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, scaleX: 0.72, scaleY: 0.72, scaleZ: 1.55 });
        const club = makeMesh(`monarch_antenna_club_${side}`, clubGeo, matChitin);
        club.position.set(sgn * 0.180 * S, 0.198 * S, 0.355 * S);
        club.rotation.set(-0.35, sgn * 0.32, 0);
        antOff.add(club);
        clubGeo.dispose();

        const tipBeadGeo = makeSmoothBlob(0.011 * S, { wSeg: 6, hSeg: 5 });
        const tipBead = makeMesh(`monarch_antenna_glow_${side}`, tipBeadGeo, matGlow, false);
        tipBead.position.set(sgn * 0.188 * S, 0.205 * S, 0.378 * S);
        antOff.add(tipBead);
        tipBeadGeo.dispose();
    }

    // ---- 4. Sculpted 4-Wing Monarch Assembly (Forewings + Hindwings, +X = Left, -X = Right) ----
    const foreOutlineL = [
        [-0.025 * S, 0.04 * S],
        [L.halfSpan * 0.16, -L.foreChord * 0.42],
        [L.halfSpan * 0.46, -L.foreChord * 0.56],
        [L.halfSpan * 0.78, -L.foreChord * 0.52],
        [L.halfSpan * 0.98, -L.foreChord * 0.36],
        [L.halfSpan * 1.00, -L.foreChord * 0.12],
        [L.halfSpan * 0.90, L.foreChord * 0.16],
        [L.halfSpan * 0.72, L.foreChord * 0.34],
        [L.halfSpan * 0.44, L.foreChord * 0.40],
        [L.halfSpan * 0.14, L.foreChord * 0.30],
        [-0.025 * S, L.foreChord * 0.14]
    ];

    const hindOutlineL = [
        [-0.022 * S, -0.02 * S],
        [L.hindSpan * 0.32, -L.hindChord * 0.28],
        [L.hindSpan * 0.76, -L.hindChord * 0.18],
        [L.hindSpan * 0.98, L.hindChord * 0.10],
        [L.hindSpan * 0.92, L.hindChord * 0.46],
        [L.hindSpan * 0.68, L.hindChord * 0.78],
        [L.hindSpan * 0.34, L.hindChord * 0.84],
        [L.hindSpan * 0.08, L.hindChord * 0.56],
        [-0.022 * S, L.hindChord * 0.24]
    ];

    const mirrorPts2D = (pts) => pts.map(([x, y]) => [-x, y]).reverse();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        // Forewing pivot (+X = Left, -X = Right)
        const forePivot = markNamedPart(makeBonePivot(`wing_${side}_pivot`, bodyPivot, [sgn * L.wingMountX, L.wingMountY, L.forewingZ], {
            role: 'wing_flap', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-24, 24], z: sgn > 0 ? [-48, 62] : [-62, 48] }
        }));
        const foreOff = makeOffsetGroup(forePivot, `wing_${side}_offset`, {
            rot: [0.06, -sgn * 0.06, sgn * 0.28]
        });

        const fPts = sgn > 0 ? foreOutlineL : mirrorPts2D(foreOutlineL);
        const foreGeo = makeBeveledExtrude(fPts, L.wingThick, 0.004 * S, {
            cornerRadius: 0.018 * S, cornerSegments: 2, bevelSegments: 2
        });
        const foreMesh = markNamedPart(makeMesh(`monarch_forewing_${side}`, foreGeo, matWing));
        foreMesh.rotation.x = -Math.PI * 0.5;
        foreOff.add(foreMesh);
        foreGeo.dispose();

        // Top & bottom stained-glass Monarch pattern decals
        mountSurfaceDecal(`monarch_fore_decal_top_${side}`, foreMesh, matForeDecal, [L.halfSpan * 0.94, L.foreChord * 0.88], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [sgn * L.halfSpan * 0.02, 0]
        });
        mountSurfaceDecal(`monarch_fore_decal_bot_${side}`, foreMesh, matForeDecal, [L.halfSpan * 0.94, L.foreChord * 0.88], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [sgn * L.halfSpan * 0.02, 0]
        });

        // 3D Costal leading-edge spar & root hinge bolster
        const costalGeo = makeTaperedTube([
            [-sgn * 0.02 * S, 0, 0.02 * S],
            [sgn * L.halfSpan * 0.38, 0.006 * S, L.foreChord * 0.50],
            [sgn * L.halfSpan * 0.78, 0.004 * S, L.foreChord * 0.48],
            [sgn * L.halfSpan * 0.96, 0, L.foreChord * 0.30]
        ], [0.020 * S, 0.016 * S, 0.011 * S, 0.007 * S], 12, 6);
        foreOff.add(makeMesh(`monarch_fore_spar_${side}`, costalGeo, matChitin));
        costalGeo.dispose();

        const hingeGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, scaleX: 1.35, scaleY: 0.75, scaleZ: 1.15 });
        const hinge = makeMesh(`monarch_fore_hinge_${side}`, hingeGeo, matChitin);
        hinge.position.set(sgn * 0.02 * S, 0.005 * S, 0.02 * S);
        foreOff.add(hinge);
        hingeGeo.dispose();

        // Bioluminescent wingtip ocelli gems (<= 10% accent area)
        for (let gIdx = 0; gIdx < 2; gIdx++) {
            const gemGeo = makeSmoothBlob((0.022 - gIdx * 0.004) * S, { wSeg: 8, hSeg: 6, scaleY: 0.48 });
            const gem = makeMesh(`monarch_fore_ocellus_${side}_${gIdx}`, gemGeo, matGlow, false);
            gem.position.set(sgn * L.halfSpan * (0.82 - gIdx * 0.08), L.wingThick * 0.58, L.foreChord * (0.28 - gIdx * 0.16));
            foreOff.add(gem);
            gemGeo.dispose();
        }

        // Hindwing pivot (+X = Left, -X = Right)
        const hindPivot = markNamedPart(makeBonePivot(`wing_hind_${side}_pivot`, bodyPivot, [sgn * (L.wingMountX * 0.92), L.wingMountY - 0.028 * S, L.hindwingZ], {
            role: 'wing_secondary_flap', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-20, 20], z: sgn > 0 ? [-40, 52] : [-52, 40] }
        }));
        const hindOff = makeOffsetGroup(hindPivot, `wing_hind_${side}_offset`, {
            rot: [-0.04, sgn * 0.04, sgn * 0.12]
        });

        const hPts = sgn > 0 ? hindOutlineL : mirrorPts2D(hindOutlineL);
        const hindGeo = makeBeveledExtrude(hPts, L.wingThick * 0.92, 0.0035 * S, {
            cornerRadius: 0.016 * S, cornerSegments: 2, bevelSegments: 2
        });
        const hindMesh = markNamedPart(makeMesh(`monarch_hindwing_${side}`, hindGeo, matWing));
        hindMesh.rotation.x = -Math.PI * 0.5;
        hindOff.add(hindMesh);
        hindGeo.dispose();

        mountSurfaceDecal(`monarch_hind_decal_top_${side}`, hindMesh, matHindDecal, [L.hindSpan * 0.90, L.hindChord * 0.92], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [sgn * L.hindSpan * 0.02, 0]
        });
        mountSurfaceDecal(`monarch_hind_decal_bot_${side}`, hindMesh, matHindDecal, [L.hindSpan * 0.90, L.hindChord * 0.92], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [sgn * L.hindSpan * 0.02, 0]
        });

        const hindSparGeo = makeTaperedTube([
            [-sgn * 0.015 * S, 0, 0],
            [sgn * L.hindSpan * 0.42, 0.004 * S, L.hindChord * 0.22],
            [sgn * L.hindSpan * 0.88, 0, -L.hindChord * 0.08]
        ], [0.014 * S, 0.011 * S, 0.006 * S], 10, 6);
        hindOff.add(makeMesh(`monarch_hind_spar_${side}`, hindSparGeo, matChitin));
        hindSparGeo.dispose();

        if (hasSwallowtail) {
            const tailPts = [
                [sgn * L.hindSpan * 0.52, 0, -L.hindChord * 0.68],
                [sgn * L.hindSpan * 0.62, -0.015 * S, -L.hindChord * 1.05],
                [sgn * L.hindSpan * 0.56, -0.028 * S, -L.hindChord * 1.38]
            ];
            const streamerGeo = makeTaperedTube(tailPts, [0.018 * S, 0.011 * S, 0.015 * S], 10, 6, { profile: 'ribbon', aspect: 0.45, normalHint: [0, 1, 0] });
            hindOff.add(makeMesh(`monarch_swallowtail_${side}`, streamerGeo, matChitin));
            streamerGeo.dispose();

            const tipDotGeo = makeSmoothBlob(0.014 * S, { wSeg: 6, hSeg: 5 });
            const tipDot = makeMesh(`monarch_swallowtail_glow_${side}`, tipDotGeo, matGlow, false);
            tipDot.position.set(sgn * L.hindSpan * 0.56, -0.028 * S, -L.hindChord * 1.38);
            hindOff.add(tipDot);
            tipDotGeo.dispose();
        }

        // Colliders on main forewing pivots
        addAutoCollider([foreMesh, hindMesh], { name: `col_monarch_wing_${side}`, type: 'box', parentNode: forePivot, layer: 'creature' });
    }

    // ---- 5. 6 Articulated Tucked Insect Legs (leg_l1..3_pivot / leg_r1..3_pivot) ----
    const legZOffsets = [L.halfThorax * 0.48, 0, -L.halfThorax * 0.46];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (let idx = 0; idx < 3; idx++) {
            const legNum = idx + 1;
            const zPos = legZOffsets[idx];
            const legPivot = mountPivotAtLocal(`leg_${side}${legNum}_pivot`, bodyPivot, [sgn * 0.068 * S, -0.095 * S, zPos], {
                role: 'insect_leg', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 40], z: sgn > 0 ? [-20, 40] : [-40, 20] }
            });
            const legOff = makeOffsetGroup(legPivot, `leg_${side}${legNum}_offset`, {
                rot: [0.22 - idx * 0.24, 0, -sgn * 0.14]
            });
            const ls = L.legScale;
            const limbGeo = makeTaperedTube([
                [0, 0.018 * ls, 0],
                [sgn * 0.052 * ls, -0.058 * ls, (idx === 0 ? 0.032 : -0.025) * ls],
                [sgn * 0.032 * ls, -0.155 * ls, (idx === 0 ? 0.072 : -0.055) * ls],
                [sgn * 0.018 * ls, -0.205 * ls, (idx === 0 ? 0.095 : -0.082) * ls]
            ], [0.014 * ls, 0.011 * ls, 0.008 * ls, 0.005 * ls], 10, 6);
            legOff.add(makeMesh(`monarch_leg_${side}${legNum}`, limbGeo, matChitin));
            limbGeo.dispose();

            const footGeo = makeSmoothBlob(0.010 * ls, { wSeg: 6, hSeg: 5, scaleZ: 1.5 });
            const foot = makeMesh(`monarch_tarsus_${side}${legNum}`, footGeo, matGold);
            foot.position.set(sgn * 0.018 * ls, -0.205 * ls, (idx === 0 ? 0.098 : -0.085) * ls);
            legOff.add(foot);
            footGeo.dispose();
        }
    }

    // ---- 6. Sockets & Primary Collider ----
    addSocket('head_top', headPivot, [0, L.headH * 0.58, L.headLen * 0.18], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.08 * S, L.headLen * 0.56], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('rider_seat', bodyPivot, [0, sMid.topY + 0.022 * S, -0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider([thoraxMesh, headMesh], { name: 'col_monarch_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });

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
            tailLength: Number(L.abdomenLen.toFixed(4))
        }
    });
}
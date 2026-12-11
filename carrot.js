// Asset: carrot | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'carrot',
    name: 'Fresh Harvest Carrot',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'farm_produce'],
    sceneTags: ['carrot', 'vegetable', 'food', 'farm', 'harvest', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        variety: { type: 'select', group: 'style', default: 'classic_orange', options: ['classic_orange', 'golden_heirloom', 'purple_dragon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.36, min: 0.26, max: 0.48, step: 0.04 },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.28, step: 0.05 },
        hasHarvestBundle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Garden Harvest Bundle',
            values: { variety: 'classic_orange', accentColor: '', bodyLength: 0.36, plumpness: 1.0, hasHarvestBundle: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Baby Garden Carrot',
            values: { variety: 'classic_orange', accentColor: '', bodyLength: 0.26, plumpness: 0.82, hasHarvestBundle: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Prize Golden Heirloom',
            values: { variety: 'golden_heirloom', accentColor: '', bodyLength: 0.46, plumpness: 1.24, hasHarvestBundle: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Moonlit Dewdrop Carrot',
            values: { variety: 'purple_dragon', accentColor: '#FF9E2C', bodyLength: 0.38, plumpness: 1.05, hasHarvestBundle: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Loose Purple Dragon',
            values: { variety: 'purple_dragon', accentColor: '', bodyLength: 0.42, plumpness: 0.90, hasHarvestBundle: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['rustic_harvest_basket', 'golden_honey_loaf', 'crunchy_red_apple', 'farmhouse_milk_jug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeTaperedTube, makeBeveledExtrude,
        makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const variety = pick(options.variety, ['classic_orange', 'golden_heirloom', 'purple_dragon'], 'classic_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.26, 0.48, 0.36);
    const plumpness = clamp(options.plumpness, 0.78, 1.28, 1.0);
    const hasHarvestBundle = options.hasHarvestBundle !== undefined ? Boolean(options.hasHarvestBundle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ variety, accentColor, bodyLength, plumpness, hasHarvestBundle, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        classic_orange: {
            skin: '#F2741F',
            crease: '#C94E14',
            leaf: '#3E9A44',
            leafTip: '#76C947',
            dew: '#B8F3FF',
            glow: '#FF9E2C'
        },
        golden_heirloom: {
            skin: '#F0B629',
            crease: '#C47F16',
            leaf: '#479E41',
            leafTip: '#8AD650',
            dew: '#FFF4C2',
            glow: '#FFD152'
        },
        purple_dragon: {
            skin: '#7A357F',
            crease: '#4E1D58',
            leaf: '#2E864A',
            leafTip: '#5FC468',
            dew: '#D4F5FF',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[variety] || PALETTES.classic_orange;
    const dewGlowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyLen: bodyLength * S,
        rMax: 0.056 * plumpness * S,
        rTip: 0.008 * S,
        leafSpan: 0.165 * S,
        babyScale: 0.66,
        rTwine: 0.0055 * S,
        tagW: 0.068 * S,
        tagH: 0.009 * S,
        tagD: 0.044 * S
    });

    const matCarrot = makeMat('mat_carrot_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.02, aoMode: 'warm',
        microKind: 'hide_wrinkle', normalScale: 0.22
    });
    const matCrease = makeMat('mat_carrot_crease', 'secondary_trim', {
        color: pal.crease, roughness: 0.62, metalness: 0.0, aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_carrot_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.56, metalness: 0.0, aoMode: 'warm'
    });
    const matLeafTip = makeMat('mat_carrot_leaf_tip', 'primary_surface', {
        color: pal.leafTip, roughness: 0.46, metalness: 0.0, aoMode: 'warm'
    });
    const matSoil = makeMat('mat_carrot_soil', 'stone_mineral', {
        color: '#5C4332', roughness: 0.90, metalness: 0.0, microKind: 'stone'
    });
    const matTwine = makeMat('mat_harvest_twine', 'wood_natural', {
        color: '#B68B56', roughness: 0.84, metalness: 0.0, microKind: 'woven_basket'
    });
    const matTagWood = makeMat('mat_tag_wood', 'wood_natural', {
        color: '#DEC092', roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matBrass = makeMat('mat_tag_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDew = makeMat('mat_carrot_dew', 'emissive_core', {
        color: pal.dew, roughness: 0.10, metalness: 0.12,
        emissive: dewGlowHex, emissiveIntensity: nightMode ? 1.35 : 0.0,
        dayEmissive: dewGlowHex, dayEmissiveIntensity: 0.0,
        nightEmissive: dewGlowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matTagDecal = makeCanvasDecal('mat_harvest_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E86A1A';
        ctx.beginPath();
        ctx.moveTo(w * 0.20, h * 0.34);
        ctx.lineTo(w * 0.28, h * 0.50);
        ctx.lineTo(w * 0.20, h * 0.66);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#3E9A44';
        ctx.beginPath();
        ctx.arc(w * 0.17, h * 0.50, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4A2E19';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('FRESH', w * 0.34, h * 0.40, w * 0.56);
        ctx.font = 'bold 24px sans-serif';
        ctx.fillStyle = '#7D4E2A';
        ctx.fillText('FARM A+', w * 0.34, h * 0.66, w * 0.56);
    }, { width: 256, height: 160, roughness: 0.66, metalness: 0.0, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.variety] || PALETTES.classic_orange;
        const glow = rHex(applied.accentColor, p.glow);
        if (matByName.mat_carrot_skin) matByName.mat_carrot_skin.color.set(p.skin);
        if (matByName.mat_carrot_crease) matByName.mat_carrot_crease.color.set(p.crease);
        if (matByName.mat_carrot_leaf) matByName.mat_carrot_leaf.color.set(p.leaf);
        if (matByName.mat_carrot_leaf_tip) matByName.mat_carrot_leaf_tip.color.set(p.leafTip);
        if (matByName.mat_carrot_dew) {
            matByName.mat_carrot_dew.color.set(p.dew);
            setDayEmissive(matByName.mat_carrot_dew, glow, 0.0);
            setNightEmissive(matByName.mat_carrot_dew, glow, 1.35);
        }
    });

    const evalCarrotRadius = (u, rMaxVal) => {
        if (u <= 0.12) {
            const k = u / 0.12;
            return rMaxVal * (0.48 + 0.52 * Math.sin(k * Math.PI * 0.5));
        }
        const t = (u - 0.12) / 0.88;
        const taper = Math.pow(Math.max(0, 1 - t * 0.88), 0.78);
        const bulge = 1 + 0.04 * Math.sin(t * Math.PI * 3.0);
        return Math.max(L.rTip, rMaxVal * taper * bulge);
    };

    const evalCarrotPos = (u, lenVal, rMaxVal, bendDir) => {
        const z = -lenVal * 0.44 + u * lenVal;
        const r = evalCarrotRadius(u, rMaxVal);
        const y = r + 0.010 * S * Math.pow(u, 1.8);
        const x = bendDir * 0.014 * S * Math.sin(u * Math.PI * 1.15);
        return [x, y, z];
    };

    const leafPts = [
        [0, 0],
        [0.015 * S, 0.016 * S],
        [0.022 * S, 0.042 * S],
        [0.013 * S, 0.068 * S],
        [0, 0.082 * S],
        [-0.013 * S, 0.068 * S],
        [-0.022 * S, 0.042 * S],
        [-0.015 * S, 0.016 * S]
    ];
    const sharedLeafGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(leafPts, 0.0055 * S, 0.0018 * S, { cornerRadius: 0.004 * S, bevelSegments: 2, smoothBevel: true })
    );

    const buildCarrotUnit = (prefix, hostGroup, lenVal, rMaxVal, bendDir, isHero) => {
        const segN = isHero ? 14 : 10;
        const bodyPts = [];
        const bodyRadii = [];
        for (let i = 0; i <= segN; i++) {
            const u = i / segN;
            bodyPts.push(evalCarrotPos(u, lenVal, rMaxVal, bendDir));
            bodyRadii.push(evalCarrotRadius(u, rMaxVal));
        }
        const bodyGeo = makeTaperedTube(bodyPts, bodyRadii, isHero ? 18 : 12, isHero ? 14 : 10, { capEnds: true });
        hostGroup.add(markNamedPart(makeMesh(`${prefix}_body`, bodyGeo, matCarrot)));
        bodyGeo.dispose();

        const crownPos = evalCarrotPos(0.01, lenVal, rMaxVal, bendDir);
        const crownGeo = makeSmoothBlob(rMaxVal * 0.56, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.45, seed: isHero ? 11 : 23 });
        const crownMesh = makeMesh(`${prefix}_crown_collar`, crownGeo, matLeaf);
        crownMesh.position.set(crownPos[0], crownPos[1], crownPos[2] - 0.002 * S);
        hostGroup.add(crownMesh);
        crownGeo.dispose();

        const soilGeo = makeSmoothBlob(rMaxVal * 0.44, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.05, scaleY: 0.85, scaleZ: 0.35, seed: isHero ? 31 : 47 });
        const soilMesh = makeMesh(`${prefix}_crown_soil`, soilGeo, matSoil);
        soilMesh.position.set(crownPos[0], crownPos[1] - 0.004 * S, crownPos[2] + 0.006 * S);
        hostGroup.add(soilMesh);
        soilGeo.dispose();

        const creaseUs = isHero ? [0.20, 0.34, 0.48, 0.62, 0.74, 0.84] : [0.28, 0.54, 0.76];
        for (let ci = 0; ci < creaseUs.length; ci++) {
            const u = creaseUs[ci];
            const cPos = evalCarrotPos(u, lenVal, rMaxVal, bendDir);
            const rSurf = evalCarrotRadius(u, rMaxVal) + 0.0012 * S;
            const startAng = (ci * 1.35 + (isHero ? 0.25 : 1.1));
            const arcSpan = 0.75 + (ci % 2) * 0.28;
            const arcPts = [];
            for (let k = 0; k <= 4; k++) {
                const a = startAng + (k / 4) * arcSpan;
                arcPts.push([
                    cPos[0] + Math.cos(a) * rSurf,
                    cPos[1] + Math.sin(a) * rSurf,
                    cPos[2] + (k - 2) * 0.0012 * S
                ]);
            }
            const crGeo = makeTaperedTube(arcPts, [0.0016 * S, 0.0032 * S, 0.0034 * S, 0.0030 * S, 0.0015 * S], 6, 6, { capEnds: true });
            hostGroup.add(makeMesh(`${prefix}_crease_${ci + 1}`, crGeo, matCrease));
            crGeo.dispose();
        }

        const tipPos = evalCarrotPos(1.0, lenVal, rMaxVal, bendDir);
        const rootTailPts = [
            [tipPos[0], tipPos[1], tipPos[2] - 0.008 * S],
            [tipPos[0] + bendDir * 0.006 * S, tipPos[1] + 0.002 * S, tipPos[2] + 0.018 * S],
            [tipPos[0] - bendDir * 0.005 * S, tipPos[1] + 0.010 * S, tipPos[2] + 0.036 * S]
        ];
        const tailGeo = makeTaperedTube(rootTailPts, [L.rTip * 0.92, L.rTip * 0.50, 0.0022 * S], 8, 6, { capEnds: true });
        hostGroup.add(makeMesh(`${prefix}_taproot_tail`, tailGeo, matCrease));
        tailGeo.dispose();

        if (isHero) {
            const rootletSpecs = [
                { u: 0.66, ang: 0.55, len: 0.026 * S },
                { u: 0.80, ang: 2.55, len: 0.022 * S }
            ];
            for (let ri = 0; ri < rootletSpecs.length; ri++) {
                const rs = rootletSpecs[ri];
                const rp = evalCarrotPos(rs.u, lenVal, rMaxVal, bendDir);
                const rr = evalCarrotRadius(rs.u, rMaxVal);
                const dx = Math.cos(rs.ang), dy = Math.sin(rs.ang);
                const rlPts = [
                    [rp[0] + dx * (rr - 0.005 * S), rp[1] + dy * (rr - 0.005 * S), rp[2]],
                    [rp[0] + dx * (rr + rs.len * 0.5), rp[1] + dy * (rr + rs.len * 0.4), rp[2] + 0.008 * S],
                    [rp[0] + dx * (rr + rs.len), rp[1] + dy * (rr + rs.len * 0.7), rp[2] + 0.018 * S]
                ];
                const rlGeo = makeTaperedTube(rlPts, [0.0032 * S, 0.0022 * S, 0.0012 * S], 6, 5, { capEnds: true });
                hostGroup.add(makeMesh(`${prefix}_rootlet_${ri + 1}`, rlGeo, matCrease));
                rlGeo.dispose();
            }
        }

        const stalkConfigs = isHero
            ? [
                { ax: 0.0, ay: 1.0, az: -0.78, len: L.leafSpan * 1.06, sc: 1.05, tipMat: matLeafTip },
                { ax: 0.52, ay: 0.84, az: -0.82, len: L.leafSpan * 0.96, sc: 0.96, tipMat: matLeaf },
                { ax: -0.50, ay: 0.86, az: -0.80, len: L.leafSpan * 0.94, sc: 0.94, tipMat: matLeaf },
                { ax: 0.78, ay: 0.44, az: -0.92, len: L.leafSpan * 0.80, sc: 0.82, tipMat: matLeafTip },
                { ax: -0.76, ay: 0.48, az: -0.90, len: L.leafSpan * 0.82, sc: 0.84, tipMat: matLeaf }
            ]
            : [
                { ax: 0.05, ay: 0.95, az: -0.80, len: L.leafSpan * 0.72, sc: 0.72, tipMat: matLeafTip },
                { ax: 0.54, ay: 0.70, az: -0.86, len: L.leafSpan * 0.64, sc: 0.66, tipMat: matLeaf },
                { ax: -0.48, ay: 0.74, az: -0.84, len: L.leafSpan * 0.62, sc: 0.64, tipMat: matLeaf }
            ];

        for (let si = 0; si < stalkConfigs.length; si++) {
            const sc = stalkConfigs[si];
            const jitterX = (rand() - 0.5) * 0.012 * S;
            const jitterY = (rand() - 0.5) * 0.010 * S;
            const p0 = [crownPos[0], crownPos[1], crownPos[2] + 0.010 * S];
            const p1 = [
                crownPos[0] + sc.ax * sc.len * 0.46 + jitterX,
                crownPos[1] + sc.ay * sc.len * 0.58 + jitterY,
                crownPos[2] + sc.az * sc.len * 0.48
            ];
            const p2 = [
                crownPos[0] + sc.ax * sc.len + jitterX * 1.4,
                crownPos[1] + sc.ay * sc.len * 0.84 + jitterY,
                crownPos[2] + sc.az * sc.len * 0.92
            ];
            const stGeo = makeTaperedTube([p0, p1, p2], [0.0085 * sc.sc * S, 0.0062 * sc.sc * S, 0.0038 * sc.sc * S], 8, 6, { capEnds: true });
            hostGroup.add(makeMesh(`${prefix}_stalk_${si + 1}`, stGeo, matLeaf));
            stGeo.dispose();

            const tipFrond = makeMesh(`${prefix}_frond_${si + 1}_tip`, sharedLeafGeo, sc.tipMat);
            tipFrond.position.set(p2[0], p2[1], p2[2]);
            tipFrond.scale.setScalar(sc.sc);
            tipFrond.rotation.set(-0.55 - si * 0.05, sc.ax * 0.65, -sc.ax * 0.55);
            hostGroup.add(tipFrond);

            for (const sgn of [-1, 1]) {
                const sideFrond = makeMesh(`${prefix}_frond_${si + 1}_${sgn > 0 ? 'l' : 'r'}`, sharedLeafGeo, matLeaf);
                sideFrond.position.set(p1[0], p1[1], p1[2]);
                sideFrond.scale.setScalar(sc.sc * 0.78);
                sideFrond.rotation.set(-0.38, sc.ax * 0.5 + sgn * 0.48, -sc.ax * 0.35 - sgn * 0.68);
                hostGroup.add(sideFrond);
            }
        }
    };

    const heroGroup = makeGroup('carrot_hero_group');
    animGroup.add(heroGroup);
    buildCarrotUnit('carrot_main', heroGroup, L.bodyLen, L.rMax, 1, true);

    const dewSpecs = [
        { u: 0.30, ang: 1.15, r: 0.0075 * S },
        { u: 0.44, ang: 0.72, r: 0.0062 * S },
        { u: 0.58, ang: 1.48, r: 0.0070 * S },
        { u: 0.72, ang: 0.95, r: 0.0054 * S }
    ];
    for (let di = 0; di < dewSpecs.length; di++) {
        const ds = dewSpecs[di];
        const dp = evalCarrotPos(ds.u, L.bodyLen, L.rMax, 1);
        const dr = evalCarrotRadius(ds.u, L.rMax);
        const dewGeo = makeSmoothBlob(ds.r, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.12, seed: 70 + di });
        const dewMesh = makeMesh(`carrot_dewdrop_${di + 1}`, dewGeo, matDew);
        dewMesh.position.set(
            dp[0] + Math.cos(ds.ang) * (dr - ds.r * 0.24),
            dp[1] + Math.sin(ds.ang) * (dr - ds.r * 0.24),
            dp[2]
        );
        heroGroup.add(dewMesh);
        dewGeo.dispose();
    }

    if (hasHarvestBundle) {
        const babyLen = L.bodyLen * L.babyScale;
        const babyRMax = L.rMax * 0.68;
        const babyGroup = makeGroup('carrot_baby_group');
        babyGroup.position.set(-(L.rMax + babyRMax - 0.010 * S), 0, 0.018 * S);
        babyGroup.rotation.set(0, 0.14, 0);
        animGroup.add(babyGroup);
        buildCarrotUnit('carrot_baby', babyGroup, babyLen, babyRMax, -1, false);

        const wrapUs = [0.22, 0.27];
        const cxWrap = -(L.rMax * 0.36);
        const rxWrap = L.rMax * 1.44 + babyRMax * 0.64;
        const ryWrap = L.rMax * 1.04;
        const cyWrap = L.rMax * 0.96;

        for (let wi = 0; wi < wrapUs.length; wi++) {
            const wp = evalCarrotPos(wrapUs[wi], L.bodyLen, L.rMax, 1);
            const ringPts = [];
            for (let k = 0; k < 18; k++) {
                const a = (k / 18) * Math.PI * 2;
                ringPts.push([
                    cxWrap + Math.cos(a) * rxWrap,
                    Math.max(L.rTwine * 1.1, cyWrap + Math.sin(a) * ryWrap),
                    wp[2] + Math.sin(a * 2) * 0.002 * S
                ]);
            }
            const ringGeo = makeTaperedTube(ringPts, L.rTwine, 20, 6, { closed: true });
            animGroup.add(markNamedPart(makeMesh(`harvest_twine_wrap_${wi + 1}`, ringGeo, matTwine)));
            ringGeo.dispose();
        }

        const knotZ = evalCarrotPos(0.245, L.bodyLen, L.rMax, 1)[2];
        const knotX = cxWrap + rxWrap * 0.88;
        const knotY = cyWrap + ryWrap * 0.54;

        const knotGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.1, scaleY: 0.9, scaleZ: 1.2, seed: 88 });
        const knotMesh = makeMesh('harvest_twine_knot', knotGeo, matTwine);
        knotMesh.position.set(knotX, knotY, knotZ);
        animGroup.add(knotMesh);
        knotGeo.dispose();

        for (const [ti, dx, dy, dz] of [
            [1, 0.026, -0.028, 0.022],
            [2, 0.032, -0.018, -0.024]
        ]) {
            const tailPts = [
                [knotX, knotY, knotZ],
                [knotX + dx * 0.55 * S, knotY + (dy * 0.35 + 0.008) * S, knotZ + dz * 0.5 * S],
                [knotX + dx * S, Math.max(0.008 * S, knotY + dy * S), knotZ + dz * S]
            ];
            const tGeo = makeTaperedTube(tailPts, [L.rTwine * 0.95, L.rTwine * 0.78, L.rTwine * 0.62], 8, 5, { capEnds: true });
            animGroup.add(makeMesh(`harvest_twine_tail_${ti}`, tGeo, matTwine));
            tGeo.dispose();
        }

        const tagGroup = makeGroup('harvest_tag_group');
        tagGroup.position.set(knotX + 0.056 * S, L.tagH * 0.52, knotZ + 0.038 * S);
        tagGroup.rotation.set(0, -0.34, 0);
        animGroup.add(tagGroup);

        const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.0035 * S, 2, 2.3));
        const tagMesh = markNamedPart(makeMesh('harvest_wooden_tag', tagGeo, matTagWood));
        tagGroup.add(tagMesh);
        tagGeo.dispose();

        const eyeletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.0025 * S, -L.tagH * 0.58],
            [0.0068 * S, -L.tagH * 0.58],
            [0.0068 * S, L.tagH * 0.58],
            [0.0025 * S, L.tagH * 0.58]
        ], 10));
        const eyeletMesh = makeMesh('harvest_tag_eyelet', eyeletGeo, matBrass);
        eyeletMesh.position.set(-L.tagW * 0.36, 0, -L.tagD * 0.22);
        tagGroup.add(eyeletMesh);
        eyeletGeo.dispose();

        mountSurfaceDecal('harvest_tag_label', tagMesh, matTagDecal, [L.tagW * 0.82, L.tagD * 0.78], {
            face: '+y',
            surfaceOffset: 0.0045,
            parent: tagGroup
        });

        const cordPts = [
            [knotX, knotY, knotZ],
            [knotX + 0.022 * S, Math.max(L.tagH, knotY * 0.55), knotZ + 0.014 * S],
            [knotX + 0.036 * S, L.tagH * 0.65, knotZ + 0.026 * S]
        ];
        const cordGeo = makeTaperedTube(cordPts, L.rTwine * 0.72, 8, 5, { capEnds: true });
        animGroup.add(makeMesh('harvest_tag_cord', cordGeo, matTwine));
        cordGeo.dispose();
    }

    sharedLeafGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.rMax * 1.05, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_carrot_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}
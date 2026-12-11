// Asset: fresh_lemon | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi whole citrus lemon with calyx star, morning dew beads, orchard seal, optional leaf sprig & juicy sliced lemon half.

export const meta = {
    id: 'fresh_lemon',
    name: 'Fresh Citrus Lemon',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['lemon', 'citrus', 'fruit', 'food', 'pickup', 'kitchen', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        ripeness: { type: 'select', group: 'style', default: 'sunny', options: ['sunny', 'meyer', 'lime_tart'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasSlicedWedge: { type: 'boolean', group: 'structure', default: true },
        hasLeafSprig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sunny Harvest Lemon',
            values: { ripeness: 'sunny', accentColor: '', plumpness: 1.0, hasSlicedWedge: true, hasLeafSprig: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Picked Tart Lemon',
            values: { ripeness: 'lime_tart', accentColor: '', plumpness: 0.88, hasSlicedWedge: false, hasLeafSprig: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Meyer Duo',
            values: { ripeness: 'meyer', accentColor: '', plumpness: 1.16, hasSlicedWedge: true, hasLeafSprig: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Moonlit Dew Citrus',
            values: { ripeness: 'sunny', accentColor: '#FFE866', plumpness: 1.05, hasSlicedWedge: true, hasLeafSprig: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Whole Meyer with Sprig',
            values: { ripeness: 'meyer', accentColor: '#FF9E2C', plumpness: 0.96, hasSlicedWedge: false, hasLeafSprig: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['sliced_orange_wedge', 'artisan_wooden_cutting_board', 'chilled_lemonade_pitcher', 'wicker_harvest_basket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeLoftSurface,
        makeBeveledExtrude, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const ripeness = pick(options.ripeness, ['sunny', 'meyer', 'lime_tart'], 'sunny');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumpness = clamp(options.plumpness, 0.85, 1.18, 1.0);
    const hasSlicedWedge = options.hasSlicedWedge !== undefined ? Boolean(options.hasSlicedWedge) : true;
    const hasLeafSprig = options.hasLeafSprig !== undefined ? Boolean(options.hasLeafSprig) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ ripeness, accentColor, plumpness, hasSlicedWedge, hasLeafSprig, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        sunny: { peel: '#F4C828', pulp: '#FFF08A', leaf: '#3B8C4A', dew: '#E8F9FF', sealBg: '#FFF6E5', sealInk: '#2E6F40' },
        meyer: { peel: '#F0A422', pulp: '#FFE06E', leaf: '#2F7A42', dew: '#FFF4CC', sealBg: '#FFF4DF', sealInk: '#8B4A1E' },
        lime_tart: { peel: '#A8C832', pulp: '#E4F492', leaf: '#2E6F40', dew: '#E5FFE8', sealBg: '#F4FAE8', sealInk: '#255C34' }
    };
    const pal = PALETTES[ripeness] || PALETTES.sunny;
    const dewHex = resolveHex(accentColor, pal.dew);

    const rBody = 0.112 * S * plumpness;
    const halfLen = 0.168 * S;
    const rHalf = 0.088 * S * plumpness;
    const hHalf = 0.092 * S;
    const halfTiltX = 0.42;
    const wholeX = hasSlicedWedge ? -0.042 * S : 0;
    const wholeZ = hasSlicedWedge ? -0.048 * S : 0;
    const wholeYaw = 0.22;

    const L = strictLayout({
        S, plumpness, rBody, halfLen, rHalf, hHalf, halfTiltX,
        wholeX, wholeZ, wholeYaw,
        wholeCenterY: rBody - 0.002 * S,
        halfX: 0.082 * S,
        halfZ: wholeZ + rBody + rHalf + 0.024 * S,
        halfCenterY: Math.hypot(rHalf * Math.sin(halfTiltX), hHalf * Math.cos(halfTiltX)) - 0.002 * S,
        rStem: 0.010 * S,
        rCalyx: 0.024 * S
    });

    const matPeel = makeMat('mat_lemon_peel', 'organic_skin', {
        color: pal.peel, roughness: 0.56, metalness: 0.02, aoMode: 'warm',
        microTexture: true, microKind: 'leather', normalScale: 0.30
    });
    const matPith = makeMat('mat_lemon_pith', 'secondary_trim', {
        color: '#FFF6DF', roughness: 0.80, metalness: 0.0, aoMode: 'warm'
    });
    const matPulp = makeMat('mat_lemon_pulp', 'primary_surface', {
        color: pal.pulp, roughness: 0.14, metalness: 0.04,
        clearcoat: 0.65, clearcoatRoughness: 0.12, aoMode: 'warm'
    });
    const matSeed = makeMat('mat_lemon_seed', 'secondary_trim', {
        color: '#F5E4B8', roughness: 0.24, metalness: 0.02, aoMode: 'warm'
    });
    const matStem = makeMat('mat_lemon_stem', 'wood_natural', {
        color: '#6E5233', roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'bark'
    });
    const matLeaf = makeMat('mat_lemon_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
    });
    const matDew = makeMat('mat_dew_drop', 'emissive_core', {
        color: dewHex, roughness: 0.10, metalness: 0.10,
        emissive: dewHex, emissiveIntensity: nightMode ? 1.15 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: dewHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matSeal = makeCanvasDecal('mat_orchard_seal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = pal.sealBg;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.sealInk;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.sealInk;
        ctx.beginPath();
        ctx.ellipse(cx, cy - h * 0.15, w * 0.14, h * 0.075, -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = `bold ${Math.round(h * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CITRUS', cx, cy + h * 0.08, w * 0.68);
        ctx.font = `600 ${Math.round(h * 0.10)}px sans-serif`;
        ctx.fillText('FRESH', cx, cy + h * 0.24, w * 0.56);
    }, { size: 256, clipCircle: true, roughness: 0.52, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.ripeness] || PALETTES.sunny;
        const g = rHex(applied.accentColor, p.dew);
        if (matByName.mat_lemon_peel) matByName.mat_lemon_peel.color.set(p.peel);
        if (matByName.mat_lemon_pulp) matByName.mat_lemon_pulp.color.set(p.pulp);
        if (matByName.mat_lemon_leaf) matByName.mat_lemon_leaf.color.set(p.leaf);
        if (matByName.mat_dew_drop) {
            matByName.mat_dew_drop.color.set(g);
            setDayEmissive(matByName.mat_dew_drop, '#000000', 0.0);
            setNightEmissive(matByName.mat_dew_drop, g, 1.15);
        }
    });

    const evalLemonR = (xLocal) => {
        const u = Math.max(-1, Math.min(1, xLocal / L.halfLen));
        const a = Math.abs(u);
        if (a <= 0.78) {
            const t = a / 0.78;
            return L.rBody * Math.pow(Math.max(0, 1 - t * t * 0.76), 0.56);
        }
        const n = (a - 0.78) / 0.22;
        const shoulderR = L.rBody * Math.pow(1 - 0.76, 0.56);
        const umboR = L.rBody * 0.26;
        const smoothN = n * n * (3 - 2 * n);
        return Math.max(0.001, (shoulderR * (1 - smoothN) + umboR * smoothN) * Math.sqrt(Math.max(0, 1 - n * n * 0.94)));
    };

    const wholeGroup = makeGroup('lemon_whole_group');
    wholeGroup.position.set(L.wholeX, L.wholeCenterY, L.wholeZ);
    wholeGroup.rotation.set(0, L.wholeYaw, 0);
    animGroup.add(wholeGroup);

    const bodyProfile = [[0, -L.halfLen]];
    const profileSteps = 18;
    for (let i = 1; i < profileSteps; i++) {
        const xVal = -L.halfLen + (i / profileSteps) * (L.halfLen * 2);
        bodyProfile.push([evalLemonR(xVal), xVal]);
    }
    bodyProfile.push([0, L.halfLen]);

    const bodyGeo = makeLatheProfile(bodyProfile, 24);
    bodyGeo.rotateZ(-Math.PI * 0.5);
    const bodyMesh = markNamedPart(makeMesh('lemon_body_shell', bodyGeo, matPeel));
    wholeGroup.add(bodyMesh);
    bodyGeo.dispose();

    const blossomGeo = makeLatheProfile([
        [0, -0.004 * S], [0.015 * S, -0.002 * S], [0.013 * S, 0.006 * S], [0.007 * S, 0.009 * S], [0, 0.006 * S]
    ], 12);
    blossomGeo.rotateZ(-Math.PI * 0.5);
    const blossomMesh = markNamedPart(makeMesh('lemon_blossom_scar', blossomGeo, matStem));
    blossomMesh.position.set(L.halfLen - 0.004 * S, 0, 0);
    wholeGroup.add(blossomMesh);
    blossomGeo.dispose();

    const calyxGeo = makeLatheProfile([
        [0, -0.008 * S], [L.rCalyx * 0.92, -0.006 * S], [L.rCalyx * 1.05, 0.004 * S],
        [L.rCalyx * 0.62, 0.012 * S], [0, 0.012 * S]
    ], 14);
    calyxGeo.rotateZ(Math.PI * 0.5);
    const calyxMesh = markNamedPart(makeMesh('lemon_calyx_collar', calyxGeo, matLeaf));
    calyxMesh.position.set(-L.halfLen + 0.004 * S, 0, 0);
    wholeGroup.add(calyxMesh);
    calyxGeo.dispose();

    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.25;
        const c = Math.cos(ang), s = Math.sin(ang);
        const sepalPts = [
            [-L.halfLen + 0.002 * S, c * L.rCalyx * 0.45, s * L.rCalyx * 0.45],
            [-L.halfLen + 0.014 * S, c * (evalLemonR(-L.halfLen + 0.014 * S) + 0.004 * S), s * (evalLemonR(-L.halfLen + 0.014 * S) + 0.004 * S)],
            [-L.halfLen + 0.032 * S, c * (evalLemonR(-L.halfLen + 0.032 * S) + 0.002 * S), s * (evalLemonR(-L.halfLen + 0.032 * S) + 0.002 * S)]
        ];
        const sepalGeo = makeTaperedTube(sepalPts, [0.0075 * S, 0.006 * S, 0.0022 * S], 6, 6, { profile: 'ribbon', aspect: 0.45 });
        wholeGroup.add(makeMesh(`lemon_calyx_sepal_${i + 1}`, sepalGeo, matLeaf));
        sepalGeo.dispose();
    }

    const stemNubPts = [
        [-L.halfLen + 0.006 * S, 0, 0],
        [-L.halfLen - 0.016 * S, 0.006 * S, -0.003 * S],
        [-L.halfLen - 0.030 * S, 0.015 * S, -0.006 * S]
    ];
    const stemNubGeo = makeTaperedTube(stemNubPts, [L.rStem * 1.05, L.rStem * 0.82, L.rStem * 0.72], 8, 8);
    wholeGroup.add(markNamedPart(makeMesh('lemon_stem_nub', stemNubGeo, matStem)));
    stemNubGeo.dispose();

    const dewGeo = makeLatheProfile([
        [0, 0], [0.0085 * S, 0.0015 * S], [0.0092 * S, 0.0055 * S], [0.0058 * S, 0.0098 * S], [0, 0.0112 * S]
    ], 10);
    const dewSpecs = [
        [-0.052, 0.62, 1.08],
        [-0.014, 0.28, 0.88],
        [0.038, 0.78, 1.15],
        [0.072, -0.45, 0.82],
        [-0.068, -0.72, 0.94],
        [0.018, -0.88, 0.78]
    ];
    for (let i = 0; i < dewSpecs.length; i++) {
        const [ux, az, sc] = dewSpecs[i];
        const lx = ux * S;
        const rSurf = evalLemonR(lx) - 0.0022 * S;
        const ny = Math.cos(az), nz = Math.sin(az);
        const drop = makeMesh(`lemon_dew_drop_${i + 1}`, dewGeo, matDew, false);
        drop.position.set(lx, ny * rSurf, nz * rSurf);
        drop.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, ny, nz).normalize());
        drop.scale.setScalar(sc);
        wholeGroup.add(drop);
    }

    mountSurfaceDecal('lemon_orchard_seal', bodyMesh, matSeal, [0.056 * S, 0.056 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0038 * S,
        offsetUV: [0.012 * S, 0.018 * S], conformToSurface: 'auto', parent: wholeGroup
    });

    if (hasLeafSprig) {
        const twigPts = [
            [-L.halfLen - 0.018 * S, 0.007 * S, -0.003 * S],
            [-L.halfLen - 0.044 * S, 0.036 * S, -0.014 * S],
            [-L.halfLen - 0.058 * S, 0.074 * S, -0.022 * S],
            [-L.halfLen - 0.046 * S, 0.104 * S, -0.018 * S]
        ];
        const twigGeo = makeTaperedTube(twigPts, [L.rStem * 0.88, L.rStem * 0.72, L.rStem * 0.56, L.rStem * 0.42], 10, 8);
        wholeGroup.add(markNamedPart(makeMesh('lemon_twig_branch', twigGeo, matStem)));
        twigGeo.dispose();

        const leafProfile = [[-0.5, 0.08], [0, -0.06], [0.5, 0.08], [0, 0.14]];
        const buildLeaf = (name, anchor, rotXYZ, leafLen, leafW, hasLeafDew) => {
            const leafGroup = makeGroup(`${name}_group`);
            leafGroup.position.set(anchor[0], anchor[1], anchor[2]);
            leafGroup.rotation.set(rotXYZ[0], rotXYZ[1], rotXYZ[2]);
            wholeGroup.add(leafGroup);

            const path = [
                [0, 0, 0.008 * S],
                [0, 0.012 * S, leafLen * 0.30],
                [0, 0.016 * S, leafLen * 0.62],
                [0, 0.004 * S, leafLen]
            ];
            const stations = [
                { t: 0.0, profile: leafProfile, scaleX: leafW * 0.14, scaleY: 0.007 * S },
                { t: 0.25, profile: leafProfile, scaleX: leafW * 0.88, scaleY: 0.008 * S },
                { t: 0.55, profile: leafProfile, scaleX: leafW * 1.0, scaleY: 0.0075 * S },
                { t: 0.82, profile: leafProfile, scaleX: leafW * 0.58, scaleY: 0.006 * S },
                { t: 1.0, profile: leafProfile, scaleX: leafW * 0.06, scaleY: 0.004 * S }
            ];
            const leafGeo = makeLoftSurface(path, stations, {
                tubularSeg: 12, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
            });
            leafGroup.add(markNamedPart(makeMesh(name, leafGeo, matLeaf)));
            leafGeo.dispose();

            const ribPts = [
                [0, -0.002 * S, -0.008 * S],
                [0, 0.009 * S, leafLen * 0.30],
                [0, 0.013 * S, leafLen * 0.62],
                [0, 0.003 * S, leafLen * 0.90]
            ];
            const ribGeo = makeTaperedTube(ribPts, [0.0045 * S, 0.0036 * S, 0.0026 * S, 0.0014 * S], 8, 6);
            leafGroup.add(makeMesh(`${name}_midrib`, ribGeo, matStem));
            ribGeo.dispose();

            if (hasLeafDew) {
                const lDrop = makeMesh(`${name}_dew`, dewGeo, matDew, false);
                lDrop.position.set(leafW * 0.18, 0.016 * S, leafLen * 0.52);
                lDrop.scale.setScalar(0.85);
                leafGroup.add(lDrop);
            }
        };

        const microTiltA = (rand() - 0.5) * 0.07;
        const microTiltB = (rand() - 0.5) * 0.07;
        buildLeaf('lemon_leaf_main', [-L.halfLen - 0.048 * S, 0.088 * S, -0.020 * S], [-0.28 + microTiltA, 1.15, -0.22], 0.145 * S, 0.074 * S, true);
        buildLeaf('lemon_leaf_secondary', [-L.halfLen - 0.052 * S, 0.064 * S, -0.020 * S], [-0.12 + microTiltB, -2.18, 0.18], 0.105 * S, 0.056 * S, false);
    }

    dewGeo.dispose();

    let halfGroup = null;
    if (hasSlicedWedge) {
        halfGroup = makeGroup('lemon_half_group');
        halfGroup.position.set(L.halfX, L.halfCenterY, L.halfZ);
        halfGroup.rotation.set(L.halfTiltX, -0.32, 0.08);
        animGroup.add(halfGroup);

        const halfPeelPts = [[0, -L.hHalf]];
        for (let i = 1; i <= 10; i++) {
            const t = i / 10;
            const yVal = -L.hHalf * (1 - t);
            const rVal = L.rHalf * Math.pow(Math.max(0, 1 - (1 - t) * (1 - t) * 0.88), 0.55);
            halfPeelPts.push([rVal, yVal]);
        }
        halfPeelPts.push([L.rHalf * 0.96, 0.002 * S]);
        halfPeelPts.push([0, 0.002 * S]);
        const halfPeelGeo = makeLatheProfile(halfPeelPts, 22);
        halfGroup.add(markNamedPart(makeMesh('lemon_half_peel', halfPeelGeo, matPeel)));
        halfPeelGeo.dispose();

        const rPith = L.rHalf * 0.88;
        const pithGeo = makeLatheProfile([
            [0, -0.002 * S], [rPith, -0.002 * S], [rPith, 0.006 * S], [rPith * 0.96, 0.008 * S], [0, 0.008 * S]
        ], 20);
        halfGroup.add(markNamedPart(makeMesh('lemon_half_pith', pithGeo, matPith)));
        pithGeo.dispose();

        const rPulp = L.rHalf * 0.78;
        const pulpGeo = makeLatheProfile([
            [0, 0.004 * S], [rPulp, 0.004 * S], [rPulp, 0.011 * S], [0, 0.011 * S]
        ], 20);
        halfGroup.add(markNamedPart(makeMesh('lemon_half_pulp_disc', pulpGeo, matPulp)));
        pulpGeo.dispose();

        const segCount = 8;
        const halfAng = (Math.PI / segCount) * 0.76;
        const rIn = 0.012 * S;
        const rOut = rPulp * 0.92;
        const segPts2D = [
            [Math.cos(-halfAng) * rIn, Math.sin(-halfAng) * rIn],
            [Math.cos(-halfAng) * rOut, Math.sin(-halfAng) * rOut],
            [Math.cos(-halfAng * 0.45) * (rOut * 1.03), Math.sin(-halfAng * 0.45) * (rOut * 1.03)],
            [Math.cos(halfAng * 0.45) * (rOut * 1.03), Math.sin(halfAng * 0.45) * (rOut * 1.03)],
            [Math.cos(halfAng) * rOut, Math.sin(halfAng) * rOut],
            [Math.cos(halfAng) * rIn, Math.sin(halfAng) * rIn]
        ];
        const segGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(segPts2D, 0.006 * S, 0.0022 * S, {
            axis: 'y', cornerRadius: 0.004 * S, cornerSegments: 2, bevelSegments: 2
        }));
        for (let i = 0; i < segCount; i++) {
            const segMesh = makeMesh(`lemon_half_segment_${i + 1}`, segGeo, matPulp);
            segMesh.position.set(0, 0.0115 * S, 0);
            segMesh.rotation.y = (i / segCount) * Math.PI * 2;
            halfGroup.add(segMesh);
        }
        segGeo.dispose();

        const coreGeo = makeLatheProfile([
            [0, 0.008 * S], [0.009 * S, 0.008 * S], [0.0075 * S, 0.0155 * S], [0, 0.0165 * S]
        ], 10);
        halfGroup.add(makeMesh('lemon_half_core', coreGeo, matPith));
        coreGeo.dispose();

        const seedGeo = makeLatheProfile([
            [0, -0.007 * S], [0.0038 * S, -0.003 * S], [0.0045 * S, 0.002 * S], [0.0024 * S, 0.007 * S], [0, 0.009 * S]
        ], 8);
        seedGeo.rotateX(Math.PI * 0.5);
        for (const [si, sIdx] of [[1, 0], [2, 3], [3, 5]]) {
            const a = (sIdx / segCount) * Math.PI * 2 + 0.08;
            const seed = makeMesh(`lemon_half_seed_${si}`, seedGeo, matSeed);
            seed.position.set(Math.cos(a) * (rPulp * 0.34), 0.0168 * S, -Math.sin(a) * (rPulp * 0.34));
            seed.rotation.set(0, a + Math.PI * 0.5, 0.15);
            halfGroup.add(seed);
        }
        seedGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.rBody, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(wholeGroup, { name: 'col_lemon_whole', type: 'capsule', axis: 'x', parentNode: animGroup, layer: 'pickup' });
    if (halfGroup) {
        addAutoCollider(halfGroup, { name: 'col_lemon_half', type: 'sphere', parentNode: animGroup, layer: 'pickup' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
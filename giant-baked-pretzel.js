// Asset: giant_baked_pretzel | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Culinary Artisan Bavarian Pretzel
// Features: Parametric over-under dough knot, belly crumb score, coarse salt crystals, oak paddle board & beer-cheese dip

export const meta = {
    id: 'giant_baked_pretzel',
    name: 'Giant Baked Pretzel',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'bakery_display'],
    sceneTags: ['pretzel', 'baked', 'bakery', 'food', 'snack', 'bavarian', 'festival', 'pickup', 'vinyl_chibi'],
    region: ['europe', 'bavaria'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        glazeStyle: { type: 'select', group: 'style', default: 'bavarian_lye', options: ['bavarian_lye', 'golden_butter', 'cinnamon_sugar', 'dark_pumpernickel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        doughThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.25, step: 0.05 },
        hasServingBoardAndDip: { type: 'boolean', group: 'structure', default: true },
        hasCoarseSaltAndScore: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.30, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Bavarian Festival Pretzel',
            values: { glazeStyle: 'bavarian_lye', accentColor: '', doughThickness: 1.0, hasServingBoardAndDip: true, hasCoarseSaltAndScore: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Handheld Butter Pretzel',
            values: { glazeStyle: 'golden_butter', accentColor: '', doughThickness: 0.82, hasServingBoardAndDip: false, hasCoarseSaltAndScore: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Oktoberfest Feast Platter',
            values: { glazeStyle: 'bavarian_lye', accentColor: '#FF9E2C', doughThickness: 1.22, hasServingBoardAndDip: true, hasCoarseSaltAndScore: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Warm Night Market Pretzel',
            values: { glazeStyle: 'dark_pumpernickel', accentColor: '#FF9E2C', doughThickness: 1.05, hasServingBoardAndDip: true, hasCoarseSaltAndScore: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Cinnamon Sugar Fair Pretzel',
            values: { glazeStyle: 'cinnamon_sugar', accentColor: '#E85D75', doughThickness: 0.95, hasServingBoardAndDip: false, hasCoarseSaltAndScore: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['bavarian_oak_beer_stein', 'artisan_sourdough_boule', 'ceramic_fondue_pot', 'wooden_bakery_display_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const glazeStyle = pick(options.glazeStyle, ['bavarian_lye', 'golden_butter', 'cinnamon_sugar', 'dark_pumpernickel'], 'bavarian_lye');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const doughThickness = clamp(options.doughThickness, 0.78, 1.25, 1.0);
    const hasServingBoardAndDip = options.hasServingBoardAndDip !== undefined ? Boolean(options.hasServingBoardAndDip) : true;
    const hasCoarseSaltAndScore = options.hasCoarseSaltAndScore !== undefined ? Boolean(options.hasCoarseSaltAndScore) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.30, 1.0);

    setAppliedOptions({
        glazeStyle, accentColor, doughThickness,
        hasServingBoardAndDip, hasCoarseSaltAndScore, nightMode, scale: S
    });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        bavarian_lye: { crust: '#7A3E18', crumb: '#FFF2D4', salt: '#FAFCFF', dip: '#E5A93B', sleeve: '#D8B68A', seal: '#C93B4B', wood: '#9C6B3F', ceramic: '#F4EFE6' },
        golden_butter: { crust: '#B86E28', crumb: '#FFF6DE', salt: '#FFFFFF', dip: '#F2B84B', sleeve: '#E2C9A0', seal: '#2F6FD6', wood: '#A8794B', ceramic: '#F7F3EA' },
        cinnamon_sugar: { crust: '#944D20', crumb: '#FCE8C5', salt: '#F4D49C', dip: '#FFF3DF', sleeve: '#E8C5B0', seal: '#D6455D', wood: '#9A6940', ceramic: '#FFF8F0' },
        dark_pumpernickel: { crust: '#4E2A14', crumb: '#E8C99B', salt: '#F5F7FA', dip: '#D98A2B', sleeve: '#C8A87E', seal: '#B84A24', wood: '#744D2D', ceramic: '#E8E2D8' }
    };
    const pal = PALETTES[glazeStyle] || PALETTES.bavarian_lye;
    const dipHex = resolveHex(accentColor, pal.dip);
    const glowHex = resolveHex(accentColor, '#FF9E2C');

    const boardH = hasServingBoardAndDip ? 0.026 * S : 0;
    const paperH = hasServingBoardAndDip ? 0.007 * S : 0;
    const rBelly = 0.042 * S * doughThickness;
    const rMid = 0.028 * S * doughThickness;
    const rArm = 0.019 * S * doughThickness;

    const L = strictLayout({
        S,
        doughThickness,
        boardW: 0.56 * S,
        boardD: 0.39 * S,
        boardH,
        paperW: 0.44 * S,
        paperD: 0.33 * S,
        paperH,
        handleLen: 0.088 * S,
        handleW: 0.072 * S,
        pretzelOffX: hasServingBoardAndDip ? -0.052 * S : 0,
        pretzelOffZ: hasServingBoardAndDip ? 0.006 * S : 0,
        baseY: hasServingBoardAndDip ? (boardH + paperH - 0.004 * S) : 0,
        rBelly,
        rMid,
        rArm,
        aspectY: 0.78,
        rCup: 0.052 * S,
        cupH: 0.056 * S,
        cupX: 0.205 * S,
        cupZ: 0.072 * S,
        rSalt: 0.0068 * S
    });

    const matCrust = makeMat('mat_pretzel_crust', 'organic_skin', {
        color: pal.crust, roughness: 0.34, metalness: 0.02,
        clearcoat: 0.36, clearcoatRoughness: 0.28,
        aoMode: 'warm', microKind: 'leather', weathering: roleProfile.weatheringPreset
    });
    const matCrumb = makeMat('mat_pretzel_crumb', 'organic_skin', {
        color: pal.crumb, roughness: 0.88, metalness: 0.0,
        aoMode: 'warm', microKind: 'cloth'
    });
    const matSalt = makeMat('mat_pretzel_salt', 'stone_mineral', {
        color: pal.salt, roughness: 0.16, metalness: 0.04
    });
    const matSleeve = makeMat('mat_bakery_sleeve', 'cloth_accent', {
        color: pal.sleeve, roughness: 0.84, metalness: 0.0,
        aoMode: 'warm', microKind: 'cloth'
    });
    const matTwine = makeMat('mat_bakery_twine', 'cloth_accent', {
        color: '#6E4726', roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
    });
    const matSeal = makeMat('mat_wax_seal', 'secondary_trim', {
        color: pal.seal, roughness: 0.30, metalness: 0.05
    });
    const matWood = makeMat('mat_serving_board', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        aoMode: 'warm', microKind: 'wood', weathering: 'subtle'
    });
    const matCeramic = makeMat('mat_dip_ramekin', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.22, metalness: 0.04
    });
    const matDip = makeMat('mat_dip_sauce', 'organic_skin', {
        color: dipHex, roughness: 0.14, metalness: 0.02,
        clearcoat: 0.45, clearcoatRoughness: 0.16, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_bakery_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHerb = makeMat('mat_herb_garnish', 'organic_skin', {
        color: '#3B8C5A', roughness: 0.56, metalness: 0.0, aoMode: 'warm'
    });
    const matWarmGlow = makeMat('mat_oven_warm_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalSeal = makeCanvasDecal('decal_bakery_seal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.seal;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F7DF9C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.19)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('1894', w * 0.5, h * 0.44, w * 0.62);
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.fillText('FRESH', w * 0.5, h * 0.64, w * 0.56);
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.12 });

    const decalPaper = makeCanvasDecal('decal_bavarian_paper', (ctx, w, h) => {
        ctx.fillStyle = '#FFF9EE';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3B78C2';
        ctx.lineWidth = 4;
        const step = 36;
        ctx.fillStyle = 'rgba(47, 111, 214, 0.22)';
        for (let y = -step; y < h + step; y += step) {
            for (let x = -step; x < w + step; x += step) {
                if (((Math.round(x / step) + Math.round(y / step)) & 1) === 0) {
                    ctx.beginPath();
                    ctx.moveTo(x + step * 0.5, y);
                    ctx.lineTo(x + step, y + step * 0.5);
                    ctx.lineTo(x + step * 0.5, y + step);
                    ctx.lineTo(x, y + step * 0.5);
                    ctx.closePath();
                    ctx.fill();
                }
            }
        }
        ctx.strokeStyle = '#C9975B';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
    }, { width: 256, height: 256, roughness: 0.84, metalness: 0.0 });

    const decalBoardPlaque = makeCanvasDecal('decal_board_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2E1E12';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F7DF9C';
        ctx.font = `bold ${Math.round(h * 0.42)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BREZEL HAUS', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 256, height: 96, roughness: 0.34, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.glazeStyle] || PALETTES.bavarian_lye;
        const dHex = rHex(applied.accentColor, p.dip);
        const gHex = rHex(applied.accentColor, '#FF9E2C');
        if (matByName.mat_pretzel_crust) matByName.mat_pretzel_crust.color.set(p.crust);
        if (matByName.mat_pretzel_crumb) matByName.mat_pretzel_crumb.color.set(p.crumb);
        if (matByName.mat_pretzel_salt) matByName.mat_pretzel_salt.color.set(p.salt);
        if (matByName.mat_dip_sauce) matByName.mat_dip_sauce.color.set(dHex);
        if (matByName.mat_bakery_sleeve) matByName.mat_bakery_sleeve.color.set(p.sleeve);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.seal);
        if (matByName.mat_serving_board) matByName.mat_serving_board.color.set(p.wood);
        if (matByName.mat_dip_ramekin) matByName.mat_dip_ramekin.color.set(p.ceramic);
        if (matByName.mat_oven_warm_glow) {
            matByName.mat_oven_warm_glow.color.set(gHex);
            setDayEmissive(matByName.mat_oven_warm_glow, gHex, 0.16);
            setNightEmissive(matByName.mat_oven_warm_glow, gHex, 1.35);
        }
    });

    // Build continuous Bavarian pretzel knot curve (right cheek -> over twist -> left lobe -> front belly -> right lobe -> under twist -> left cheek)
    const knotWaypoints = [
        { p: [0.138, L.rBelly * 1.18, 0.072], r: L.rArm * 0.90 },
        { p: [0.068, L.rArm * 1.65, 0.024], r: L.rArm * 0.94 },
        { p: [0.000, L.rArm * 2.28, -0.016], r: L.rArm * 0.96 },
        { p: [-0.072, L.rArm * 1.40, -0.068], r: L.rArm * 1.04 },
        { p: [-0.152, L.rMid * 0.88, -0.112], r: L.rMid * 0.96 },
        { p: [-0.194, L.rMid * 0.84, -0.022], r: L.rMid * 1.08 },
        { p: [-0.142, L.rBelly * 0.80, 0.084], r: L.rBelly * 0.92 },
        { p: [-0.072, L.rBelly * 0.82, 0.126], r: L.rBelly * 1.04 },
        { p: [0.000, L.rBelly * 0.84, 0.140], r: L.rBelly * 1.10 },
        { p: [0.072, L.rBelly * 0.82, 0.126], r: L.rBelly * 1.04 },
        { p: [0.142, L.rBelly * 0.80, 0.084], r: L.rBelly * 0.92 },
        { p: [0.194, L.rMid * 0.84, -0.022], r: L.rMid * 1.08 },
        { p: [0.152, L.rMid * 0.88, -0.112], r: L.rMid * 0.96 },
        { p: [0.072, L.rArm * 0.92, -0.068], r: L.rArm * 1.04 },
        { p: [0.000, L.rArm * 0.88, -0.016], r: L.rArm * 0.96 },
        { p: [-0.068, L.rArm * 1.06, 0.024], r: L.rArm * 0.94 },
        { p: [-0.138, L.rBelly * 1.18, 0.072], r: L.rArm * 0.90 }
    ];

    const pretzelGroup = makeGroup('pretzel_hero_group');
    pretzelGroup.position.set(L.pretzelOffX, L.baseY, L.pretzelOffZ);
    animGroup.add(pretzelGroup);

    const curvePts = knotWaypoints.map((wp) => new THREE.Vector3(wp.p[0] * S, wp.p[1], wp.p[2] * S));
    const knotCurve = new THREE.CatmullRomCurve3(curvePts, false, 'centripetal', 0.5);

    const evalKnotRadius = (u) => {
        const f = clamp(u, 0, 1, 0.5) * (knotWaypoints.length - 1);
        const i0 = Math.min(knotWaypoints.length - 2, Math.floor(f));
        const a = f - i0;
        return knotWaypoints[i0].r * (1 - a) + knotWaypoints[i0 + 1].r * a;
    };

    const sampleCount = 56;
    const tubePts = [];
    const tubeRadii = [];
    for (let i = 0; i <= sampleCount; i++) {
        const u = i / sampleCount;
        const pt = knotCurve.getPoint(u);
        tubePts.push([pt.x, pt.y, pt.z]);
        tubeRadii.push(evalKnotRadius(u));
    }

    const bodyGeo = makeTaperedTube(tubePts, tubeRadii, 64, 14, {
        profile: 'round', aspect: L.aspectY, normalHint: [0, 1, 0], capEnds: true
    });
    const bodyMesh = markNamedPart(makeMesh('pretzel_dough_body', bodyGeo, matCrust));
    pretzelGroup.add(bodyMesh);
    bodyGeo.dispose();

    // Hand-pressed dough arm end nubs tucked onto the belly shoulders
    const tipGeo = makeSmoothBlob(L.rArm * 0.96, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.05, seed: 11 });
    for (const [tag, sgn] of [['r', 1], ['l', -1]]) {
        const tip = markNamedPart(makeMesh(`pretzel_arm_tip_${tag}`, tipGeo, matCrust));
        tip.position.set(sgn * 0.140 * S, L.rBelly * 1.14, 0.074 * S);
        tip.rotation.set(0.18, sgn * -0.45, sgn * 0.22);
        pretzelGroup.add(tip);
    }
    tipGeo.dispose();

    // Central dough twist fusion saddle
    const twistSaddleGeo = makeSmoothBlob(L.rArm * 1.08, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.32, scaleY: 0.72, scaleZ: 1.15, seed: 23 });
    const twistSaddle = makeMesh('pretzel_twist_pinch', twistSaddleGeo, matCrust);
    twistSaddle.position.set(0, L.rArm * 1.62, -0.016 * S);
    pretzelGroup.add(twistSaddle);
    twistSaddleGeo.dispose();

    // Organic oven-baked crust blisters along belly and outer lobes
    const blisterSpecs = [
        [0.44, 0.012, 0.85], [0.56, 0.012, 0.90],
        [0.31, 0.009, 0.78], [0.69, 0.009, 0.82]
    ];
    for (let bi = 0; bi < blisterSpecs.length; bi++) {
        const [u, rad, sc] = blisterSpecs[bi];
        const pt = knotCurve.getPoint(u);
        const rHere = evalKnotRadius(u);
        const bGeo = makeSmoothBlob(rad * S * sc, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.3, scaleY: 0.55, scaleZ: 1.1, seed: 31 + bi * 7 });
        const bMesh = makeMesh(`pretzel_crust_blister_${bi + 1}`, bGeo, matCrust);
        bMesh.position.set(pt.x, pt.y + rHere * L.aspectY * 0.76, pt.z);
        bMesh.rotation.y = (rand() - 0.5) * 0.6;
        pretzelGroup.add(bMesh);
        bGeo.dispose();
    }

    // Subtle baked belly crease (always present) or full oven-burst fluffy crumb score + coarse salt crystals
    if (hasCoarseSaltAndScore) {
        const scorePts = [];
        const scoreRadii = [];
        const lipLeftPts = [];
        const lipRightPts = [];
        for (let k = 0; k <= 12; k++) {
            const frac = k / 12;
            const u = 0.43 + frac * 0.14;
            const pt = knotCurve.getPoint(u);
            const rHere = evalKnotRadius(u);
            const env = Math.sin(frac * Math.PI);
            const topY = pt.y + rHere * L.aspectY * 0.82;
            scorePts.push([pt.x, topY, pt.z + 0.004 * S]);
            scoreRadii.push(Math.max(0.003 * S, L.rBelly * 0.34 * env));
            lipLeftPts.push([pt.x, topY + 0.001 * S, pt.z - L.rBelly * 0.24 * env]);
            lipRightPts.push([pt.x, topY + 0.001 * S, pt.z + L.rBelly * 0.28 * env]);
        }
        const scoreGeo = makeTaperedTube(scorePts, scoreRadii, 18, 8, {
            profile: 'round', aspect: 0.52, normalHint: [0, 1, 0], capEnds: true
        });
        pretzelGroup.add(markNamedPart(makeMesh('pretzel_belly_crumb_score', scoreGeo, matCrumb)));
        scoreGeo.dispose();

        const lipGeoA = makeTaperedTube(lipLeftPts, 0.0055 * S, 14, 6, { profile: 'round', aspect: 0.75, normalHint: [0, 1, 0], capEnds: true });
        const lipGeoB = makeTaperedTube(lipRightPts, 0.0055 * S, 14, 6, { profile: 'round', aspect: 0.75, normalHint: [0, 1, 0], capEnds: true });
        pretzelGroup.add(makeMesh('pretzel_score_lip_back', lipGeoA, matCrust));
        pretzelGroup.add(makeMesh('pretzel_score_lip_front', lipGeoB, matCrust));
        lipGeoA.dispose();
        lipGeoB.dispose();

        // 16 chunky faceted coarse pretzel salt crystals embedded across crust
        const saltGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.rSalt * 1.4, L.rSalt * 1.0, L.rSalt * 1.25, L.rSalt * 0.22, 1, 2.2)));
        const saltSamples = [
            [0.06, 0.12], [0.13, -0.08], [0.22, 0.14], [0.28, -0.10],
            [0.35, 0.15], [0.40, -0.14], [0.46, -0.30], [0.50, -0.34],
            [0.54, -0.28], [0.60, 0.16], [0.65, -0.12], [0.72, 0.12],
            [0.78, -0.14], [0.85, 0.10], [0.91, -0.08], [0.96, 0.10]
        ];
        for (let si = 0; si < saltSamples.length; si++) {
            const [u, sideFrac] = saltSamples[si];
            const pt = knotCurve.getPoint(u);
            const tan = knotCurve.getTangent(u);
            const rHere = evalKnotRadius(u);
            const sideX = -tan.z;
            const sideZ = tan.x;
            const saltMesh = makeMesh(`pretzel_salt_crystal_${si + 1}`, saltGeo, matSalt);
            saltMesh.position.set(
                pt.x + sideX * rHere * sideFrac,
                pt.y + rHere * L.aspectY * 0.90,
                pt.z + sideZ * rHere * sideFrac
            );
            saltMesh.rotation.set((rand() - 0.5) * 0.45, rand() * Math.PI * 2, (rand() - 0.5) * 0.45);
            const sc = 0.78 + rand() * 0.46;
            saltMesh.scale.set(sc, sc * 0.85, sc);
            pretzelGroup.add(saltMesh);
        }
        saltGeo.dispose();
    } else {
        const creasePts = [];
        for (let k = 0; k <= 8; k++) {
            const u = 0.45 + (k / 8) * 0.10;
            const pt = knotCurve.getPoint(u);
            const rHere = evalKnotRadius(u);
            creasePts.push([pt.x, pt.y + rHere * L.aspectY * 0.86, pt.z]);
        }
        const creaseGeo = makeTaperedTube(creasePts, 0.0045 * S, 12, 6, { profile: 'round', aspect: 0.65, normalHint: [0, 1, 0], capEnds: true });
        pretzelGroup.add(makeMesh('pretzel_belly_crease', creaseGeo, matCrumb));
        creaseGeo.dispose();
    }

    // Kraft paper artisan bakery grab-sleeve wrapped around the left-back shoulder (gives rich silhouette even without board)
    const sleeveU = 0.34;
    const sleevePt = knotCurve.getPoint(sleeveU);
    const sleeveTan = knotCurve.getTangent(sleeveU);
    const sleeveR = evalKnotRadius(sleeveU) + 0.005 * S;
    const sleeveGroup = makeGroup('pretzel_bakery_sleeve_group');
    sleeveGroup.position.set(sleevePt.x, sleevePt.y, sleevePt.z);
    sleeveGroup.rotation.y = Math.atan2(sleeveTan.x, sleeveTan.z);
    pretzelGroup.add(sleeveGroup);

    const sleeveGeo = makeRoundedBox(sleeveR * 2.25, sleeveR * L.aspectY * 2.18, 0.068 * S, 0.008 * S, 2, 2.3);
    const sleeveMesh = markNamedPart(makeMesh('pretzel_paper_sleeve', sleeveGeo, matSleeve));
    sleeveGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const foldGeo = makeRoundedBox(sleeveR * 2.34, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.2);
    for (const [ftag, fz] of [['front', 0.028 * S], ['back', -0.028 * S]]) {
        const fold = makeMesh(`pretzel_sleeve_fold_${ftag}`, foldGeo, matSleeve);
        fold.position.set(0, sleeveR * L.aspectY * 1.06, fz);
        sleeveGroup.add(fold);
    }
    foldGeo.dispose();

    const twineGeo = makeRoundedBox(sleeveR * 2.38, sleeveR * L.aspectY * 2.28, 0.006 * S, 0.002 * S, 1, 2.2);
    for (const [ti, tz] of [[1, -0.012 * S], [2, 0.012 * S]]) {
        const band = makeMesh(`pretzel_twine_band_${ti}`, twineGeo, matTwine);
        band.position.set(0, 0, tz);
        sleeveGroup.add(band);
    }
    twineGeo.dispose();

    const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.017 * S, 0.004 * S], [0.015 * S, 0.006 * S], [0, 0.006 * S]
    ], 14));
    const sealMesh = markNamedPart(makeMesh('pretzel_wax_stamp', sealGeo, matSeal));
    sealMesh.position.set(0, sleeveR * L.aspectY * 1.08, 0);
    sleeveGroup.add(sealMesh);
    sealGeo.dispose();

    mountSurfaceDecal('pretzel_wax_stamp_decal', sealMesh, decalSeal, [0.026 * S, 0.026 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0035, parent: sleeveGroup
    });

    // Optional Oak Bakery Paddle Board + Checkered Parchment + Ceramic Dip Ramekin + Spreader Knife + Herb Garnish
    if (hasServingBoardAndDip) {
        const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.009 * S, 2, 2.4));
        const boardMesh = markNamedPart(makeMesh('bakery_paddle_board', boardGeo, matWood));
        boardMesh.position.set(0, L.boardH * 0.5, 0);
        animGroup.add(boardMesh);
        boardGeo.dispose();

        // Sculpted paddle handle on -X side with brass grommet & hanging leather loop
        const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleLen + 0.022 * S, L.boardH * 0.86, L.handleW, 0.008 * S, 2, 2.5));
        const handleMesh = markNamedPart(makeMesh('bakery_paddle_handle', handleGeo, matWood));
        handleMesh.position.set(-L.boardW * 0.5 - L.handleLen * 0.42, L.boardH * 0.48, 0);
        animGroup.add(handleMesh);
        handleGeo.dispose();

        const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.008 * S, 0], [0.014 * S, 0], [0.014 * S, L.boardH * 0.96], [0.008 * S, L.boardH * 0.96]
        ], 12));
        const grommetMesh = makeMesh('paddle_handle_grommet', grommetGeo, matBrass);
        grommetMesh.position.set(-L.boardW * 0.5 - L.handleLen * 0.66, L.boardH * 0.02, 0);
        animGroup.add(grommetMesh);
        grommetGeo.dispose();

        // Checkered Bavarian parchment liner stepped cleanly proud of board top
        const paperGeo = makeRoundedBox(L.paperW, L.paperH, L.paperD, 0.003 * S, 1, 2.2);
        const paperMesh = markNamedPart(makeMesh('bakery_parchment_liner', paperGeo, matSleeve));
        paperMesh.position.set(L.pretzelOffX + 0.01 * S, L.boardH + L.paperH * 0.5, 0);
        paperMesh.rotation.y = 0.045;
        animGroup.add(paperMesh);
        paperGeo.dispose();

        mountSurfaceDecal('bakery_parchment_pattern', paperMesh, decalPaper, [L.paperW * 0.92, L.paperD * 0.92], {
            face: '+y', surfaceOffset: 0.0045
        });

        // Brass bakery brand plaque inset on front board lip
        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.006 * S, 0.036 * S, 0.002 * S, 1, 2.4));
        const plaqueMesh = markNamedPart(makeMesh('bakery_brand_plaque', plaqueGeo, matBrass));
        plaqueMesh.position.set(0.06 * S, L.boardH + 0.003 * S, L.boardD * 0.5 - 0.024 * S);
        animGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        mountSurfaceDecal('bakery_brand_plaque_decal', plaqueMesh, decalBoardPlaque, [0.104 * S, 0.028 * S], {
            face: '+y', surfaceOffset: 0.0035
        });

        // Glazed Ceramic Dipping Ramekin (beer-cheese / Bavarian mustard)
        const cupGroup = makeGroup('dip_ramekin_group');
        cupGroup.position.set(L.cupX, L.boardH - 0.003 * S, L.cupZ);
        animGroup.add(cupGroup);

        const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCup * 0.78, 0], [L.rCup * 0.88, L.cupH * 0.14],
            [L.rCup, L.cupH * 0.72], [L.rCup * 1.06, L.cupH * 0.96],
            [L.rCup * 0.96, L.cupH], [L.rCup * 0.84, L.cupH * 0.92],
            [L.rCup * 0.76, L.cupH * 0.22], [0, L.cupH * 0.22]
        ], 18));
        cupGroup.add(markNamedPart(makeMesh('dip_ceramic_ramekin', cupGeo, matCeramic)));
        cupGeo.dispose();

        // Warm brass collar ring around ramekin base (carries localized warm-lamp glow in nightMode)
        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCup * 0.82, 0.002 * S], [L.rCup * 0.96, 0.004 * S],
            [L.rCup * 0.96, 0.013 * S], [L.rCup * 0.85, 0.015 * S]
        ], 16));
        cupGroup.add(makeMesh('dip_ramekin_brass_ring', ringGeo, matBrass));
        ringGeo.dispose();

        // Localized warm-amber oven indicator gem on ramekin front
        const gemGeo = makeSmoothBlob(0.0085 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.2, scaleY: 0.8, scaleZ: 0.8, seed: 47 });
        const gemMesh = makeMesh('dip_warmer_glow_gem', gemGeo, matWarmGlow, false);
        gemMesh.position.set(0, 0.009 * S, L.rCup * 0.96);
        cupGroup.add(gemMesh);
        gemGeo.dispose();

        // Thick glossy dipping sauce with artisanal swirl peak
        const sauceGeo = makeLatheProfile([
            [0, L.cupH * 0.26], [L.rCup * 0.78, L.cupH * 0.26],
            [L.rCup * 0.86, L.cupH * 0.82], [L.rCup * 0.42, L.cupH * 0.90],
            [L.rCup * 0.12, L.cupH * 1.02], [0, L.cupH * 1.04]
        ], 16);
        cupGroup.add(markNamedPart(makeMesh('dip_sauce_fill', sauceGeo, matDip)));
        sauceGeo.dispose();

        // Wooden butter / mustard spreader knife resting beside the ramekin
        const knifeGroup = makeGroup('spreader_knife_group');
        knifeGroup.position.set(L.cupX - 0.012 * S, L.boardH + 0.008 * S, L.cupZ - L.rCup - 0.056 * S);
        knifeGroup.rotation.y = 0.28;
        animGroup.add(knifeGroup);

        const kHandleGeo = makeRoundedBox(0.018 * S, 0.013 * S, 0.064 * S, 0.005 * S, 1, 2.4);
        const kHandle = markNamedPart(makeMesh('spreader_knife_handle', kHandleGeo, matWood));
        kHandle.position.set(0, 0, -0.026 * S);
        knifeGroup.add(kHandle);
        kHandleGeo.dispose();

        const kFerruleGeo = makeRoundedBox(0.019 * S, 0.014 * S, 0.010 * S, 0.002 * S, 1, 2.2);
        const kFerrule = makeMesh('spreader_knife_ferrule', kFerruleGeo, matBrass);
        kFerrule.position.set(0, 0, 0.009 * S);
        knifeGroup.add(kFerrule);
        kFerruleGeo.dispose();

        const kBladePts = [
            [-0.007 * S, 0.012 * S], [0.007 * S, 0.012 * S],
            [0.010 * S, 0.054 * S], [0.004 * S, 0.068 * S],
            [-0.007 * S, 0.064 * S]
        ];
        const kBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(kBladePts, 0.004 * S, 0.0012 * S, { axis: 'y' }));
        const kBlade = makeMesh('spreader_knife_blade', kBladeGeo, matBrass);
        kBlade.position.set(0, 0, 0.002 * S);
        knifeGroup.add(kBlade);
        kBladeGeo.dispose();

        // Fresh herb garnish sprigs tucked beside the ramekin
        const leafGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.09, scaleX: 1.5, scaleY: 0.35, scaleZ: 0.9, seed: 61 });
        for (const [li, lx, lz, ry] of [
            [1, -0.048, 0.042, 0.55],
            [2, -0.036, 0.054, 1.25],
            [3, -0.058, 0.030, -0.35]
        ]) {
            const leaf = makeMesh(`garnish_herb_leaf_${li}`, leafGeo, matHerb);
            leaf.position.set(L.cupX + lx * S, L.boardH + 0.005 * S, L.cupZ + lz * S);
            leaf.rotation.set(0.12, ry, -0.15);
            animGroup.add(leaf);
        }
        leafGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [L.pretzelOffX, L.baseY + L.rBelly * 1.1, L.pretzelOffZ], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_giant_pretzel_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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
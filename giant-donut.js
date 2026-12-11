// Asset: giant_donut | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Monumental upright frosted vinyl-chibi donut on a stepped wafer plinth with whipped-cream cradle, drips, sprinkles, lollipop & candy-cane sign.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'giant_donut',
    name: 'Giant Frosted Donut Monument',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_monument', 'night_lights', 'equippable_sockets'],
    sceneTags: ['candy', 'donut', 'fairytale', 'monument', 'dessert', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'strawberry_pink', options: ['strawberry_pink', 'chocolate_fudge', 'matcha_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        donutRadius: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.85, step: 0.15 },
        hasLollipopAndSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Strawberry Glaze Hero', values: { colorway: 'strawberry_pink', accentColor: '', donutRadius: 1.55, hasLollipopAndSign: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Cocoa Donut', values: { colorway: 'chocolate_fudge', accentColor: '', donutRadius: 1.25, hasLollipopAndSign: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Matcha Monument', values: { colorway: 'matcha_mint', accentColor: '', donutRadius: 1.85, hasLollipopAndSign: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Sugar Glow Night', values: { colorway: 'strawberry_pink', accentColor: '#FF4FD8', donutRadius: 1.40, hasLollipopAndSign: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Bare Fudge Ring', values: { colorway: 'chocolate_fudge', accentColor: '#FF9E2C', donutRadius: 1.70, hasLollipopAndSign: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['candy_cane_lamppost', 'gingerbread_cottage', 'giant_cupcake_gazebo', 'gummy_bear_statue'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['strawberry_pink', 'chocolate_fudge', 'matcha_mint'], 'strawberry_pink');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const donutRadius = clamp(options.donutRadius, 1.25, 1.85, 1.55);
    const hasLollipopAndSign = options.hasLollipopAndSign !== undefined ? Boolean(options.hasLollipopAndSign) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, donutRadius, hasLollipopAndSign, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        strawberry_pink: {
            dough: '#D99652', glaze: '#F26B9E', cream: '#FFF6E5', wafer: '#C99664',
            sprinkleA: '#5AD2F4', sprinkleB: '#FFD147', cherry: '#D92B4B', glow: '#FF8AD4'
        },
        chocolate_fudge: {
            dough: '#D4914E', glaze: '#5A3324', cream: '#FFF3DC', wafer: '#B88454',
            sprinkleA: '#FF6B8B', sprinkleB: '#6FE3A1', cherry: '#E03352', glow: '#FFAE42'
        },
        matcha_mint: {
            dough: '#DC9E5A', glaze: '#6EB86B', cream: '#FFF8EB', wafer: '#C59A6B',
            sprinkleA: '#FF7EA8', sprinkleB: '#FFE066', cherry: '#D62E4E', glow: '#66FFCC'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.strawberry_pink;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rMajorVal = donutRadius * S;
    const rTubeVal = donutRadius * 0.42 * S;
    const plinthHVal = 0.34 * S;
    const pedestalHVal = 0.54 * S;
    const donutCenterYVal = plinthHVal + pedestalHVal + rMajorVal * 0.88;

    const L = strictLayout({
        S,
        rMajor: rMajorVal,
        rTube: rTubeVal,
        plinthH: plinthHVal,
        rPlinth: Math.max(2.15 * S, rMajorVal + rTubeVal + 0.42 * S),
        pedestalH: pedestalHVal,
        rPedestal: Math.max(0.92 * S, rMajorVal * 0.56),
        donutCenterY: donutCenterYVal,
        rLollipop: 0.46 * S,
        rStick: 0.055 * S,
        rCherry: 0.24 * S,
        rBulb: 0.068 * S,
        hasLollipopAndSign: hasLollipopAndSign ? 1 : 0
    });

    const matDough = makeMat('mat_donut_dough', 'primary_surface', {
        color: pal.dough, roughness: 0.80, metalness: 0.02, microKind: 'cork', weathering: roleProfile.weatheringPreset
    });
    const matGlaze = makeMat('mat_donut_glaze', 'organic_skin', {
        color: pal.glaze, roughness: 0.24, metalness: 0.04, clearcoat: 0.45, clearcoatRoughness: 0.18
    });
    const matCream = makeMat('mat_donut_cream', 'secondary_trim', {
        color: pal.cream, roughness: 0.54, metalness: 0.02
    });
    const matWafer = makeMat('mat_donut_wafer', 'stone_mineral', {
        color: pal.wafer, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket'
    });
    const matBrass = makeMat('mat_donut_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matSprinkleA = makeMat('mat_donut_sprinkle_a', 'cloth_accent', {
        color: pal.sprinkleA, roughness: 0.36, metalness: 0.04
    });
    const matSprinkleB = makeMat('mat_donut_sprinkle_b', 'cloth_accent', {
        color: pal.sprinkleB, roughness: 0.36, metalness: 0.04
    });
    const matCherry = makeMat('mat_donut_cherry', 'glass_clear', {
        color: pal.cherry, roughness: 0.14, metalness: 0.08, clearcoat: 0.6, clearcoatRoughness: 0.12
    });
    const matStem = makeMat('mat_donut_stem', 'wood_natural', {
        color: '#4E7D3A', roughness: 0.66, metalness: 0.02
    });
    const matCandyStripe = makeMat('mat_donut_candy_stripe', 'secondary_trim', {
        color: '#D93B58', roughness: 0.30, metalness: 0.04
    });
    const matGlow = makeMat('mat_donut_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.strawberry_pink;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_donut_dough) matByName.mat_donut_dough.color.set(p.dough);
        if (matByName.mat_donut_glaze) matByName.mat_donut_glaze.color.set(p.glaze);
        if (matByName.mat_donut_cream) matByName.mat_donut_cream.color.set(p.cream);
        if (matByName.mat_donut_wafer) matByName.mat_donut_wafer.color.set(p.wafer);
        if (matByName.mat_donut_sprinkle_a) matByName.mat_donut_sprinkle_a.color.set(p.sprinkleA);
        if (matByName.mat_donut_sprinkle_b) matByName.mat_donut_sprinkle_b.color.set(p.sprinkleB);
        if (matByName.mat_donut_cherry) matByName.mat_donut_cherry.color.set(p.cherry);
        if (matByName.mat_donut_glow) {
            matByName.mat_donut_glow.color.set(g);
            setDayEmissive(matByName.mat_donut_glow, g, 0.20);
            setNightEmissive(matByName.mat_donut_glow, g, 1.45);
        }
    });

    // 1. Stepped Wafer-Biscuit Diorama Plinth
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 1.03, 0],
        [L.rPlinth * 1.04, L.plinthH * 0.22],
        [L.rPlinth * 1.00, L.plinthH * 0.32],
        [L.rPlinth * 0.98, L.plinthH * 0.88],
        [L.rPlinth * 0.94, L.plinthH],
        [0, L.plinthH]
    ], 24);
    const plinthMesh = markNamedPart(makeMesh('donut_plinth_base', plinthGeo, matWafer));
    animGroup.add(plinthMesh);

    const plinthTrimGeo = makeLatheProfile([
        [0, L.plinthH * 0.64],
        [L.rPlinth * 1.015, L.plinthH * 0.64],
        [L.rPlinth * 1.035, L.plinthH * 0.76],
        [L.rPlinth * 1.015, L.plinthH * 0.88],
        [0, L.plinthH * 0.88]
    ], 24);
    const plinthTrim = makeMesh('donut_plinth_cream_band', plinthTrimGeo, matCream);
    animGroup.add(plinthTrim);

    const waferStep = makeMesh('donut_front_wafer_step', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.16 * S, 0.46 * S, 0.04 * S, 2, 2.4)), matWafer);
    waferStep.position.set(0, 0.08 * S, L.rPlinth * 0.86);
    animGroup.add(waferStep);

    // 2. Sculpted Waffle Pedestal & Whipped-Cream Cradle
    const pedGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S],
        [L.rPedestal * 1.12, L.plinthH - 0.02 * S],
        [L.rPedestal * 1.04, L.plinthH + L.pedestalH * 0.25],
        [L.rPedestal * 0.82, L.plinthH + L.pedestalH * 0.65],
        [L.rPedestal * 0.96, L.plinthH + L.pedestalH],
        [L.rPedestal * 0.88, L.plinthH + L.pedestalH + 0.08 * S],
        [0, L.plinthH + L.pedestalH + 0.08 * S]
    ], 20);
    const pedestalMesh = markNamedPart(makeMesh('donut_waffle_pedestal', pedGeo, matWafer));
    animGroup.add(pedestalMesh);

    const brassCollarGeo = makeLatheProfile([
        [0, L.plinthH + L.pedestalH * 0.56],
        [L.rPedestal * 0.88, L.plinthH + L.pedestalH * 0.56],
        [L.rPedestal * 0.92, L.plinthH + L.pedestalH * 0.65],
        [L.rPedestal * 0.88, L.plinthH + L.pedestalH * 0.74],
        [0, L.plinthH + L.pedestalH * 0.74]
    ], 20);
    const brassCollar = makeMesh('donut_pedestal_brass_ring', brassCollarGeo, matBrass);
    animGroup.add(brassCollar);

    const creamPuffGeo = makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.18, scaleY: 0.86, scaleZ: 1.12, seed: 11 });
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.25;
        const puff = makeMesh(`cradle_cream_puff_${i + 1}`, creamPuffGeo, matCream);
        puff.position.set(
            Math.cos(ang) * L.rPedestal * 0.76,
            L.plinthH + L.pedestalH + 0.08 * S + (i % 2) * 0.03 * S,
            Math.sin(ang) * L.rPedestal * 0.58
        );
        puff.rotation.y = ang;
        animGroup.add(puff);
    }
    creamPuffGeo.dispose();

    // Brass structural cradle braces into lower donut flanks
    for (const sgn of [-1, 1]) {
        const pBot = [sgn * L.rPedestal * 0.78, L.plinthH + L.pedestalH * 0.66, 0];
        const pTop = [sgn * L.rMajor * 0.62, L.donutCenterY - L.rMajor * 0.72, 0];
        makeStrutBetween(`donut_cradle_brace_${sgn > 0 ? 'l' : 'r'}`, pBot, pTop, [0.065 * S, 0.052 * S], matBrass, { parent: animGroup, embed: 0.04 * S });
    }

    // 3. Hero Giant Donut Dough Torus (Upright in XY plane facing +Z)
    const ringCount = 24;
    const doughPath = [];
    for (let i = 0; i < ringCount; i++) {
        const a = (i / ringCount) * Math.PI * 2;
        doughPath.push([Math.cos(a) * L.rMajor, L.donutCenterY + Math.sin(a) * L.rMajor, 0]);
    }
    const doughStations = [];
    for (let k = 0; k <= 8; k++) {
        const t = k / 8;
        const wobble = 1.0 + Math.sin(t * Math.PI * 6) * 0.028;
        doughStations.push({
            t,
            profile: 'circle',
            scaleX: L.rTube * 0.94 * wobble,
            scaleY: L.rTube * 1.04 * wobble
        });
    }
    const doughGeo = makeLoftSurface(doughPath, doughStations, {
        tubularSeg: 32, radialSeg: 14, closed: true, normalHint: [0, 0, 1]
    });
    const doughMesh = markNamedPart(makeMesh('donut_dough_body', doughGeo, matDough));
    animGroup.add(doughMesh);

    // Subtle pale golden fry-line ring around outer perimeter
    const fryPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        fryPts.push([Math.cos(a) * (L.rMajor + L.rTube * 0.96), L.donutCenterY + Math.sin(a) * (L.rMajor + L.rTube * 0.96), 0]);
    }
    const fryBandGeo = makeTaperedTube(fryPts, 0.055 * S, 32, 8, { closed: true, normalHint: [0, 0, 1] });
    const fryBand = makeMesh('donut_fry_equator', fryBandGeo, matCream);
    animGroup.add(fryBand);

    // 4. Thick Glossy Frosting Glaze (Front + Rim Wrap + Back Crest Coverage)
    const glazeProfilePts = [];
    const glazeArcN = 14;
    for (let i = 0; i <= glazeArcN; i++) {
        const u = i / glazeArcN;
        const ang = -Math.PI * 0.62 + u * Math.PI * 1.24;
        glazeProfilePts.push([Math.cos(ang), Math.sin(ang)]);
    }
    const glazePath = [];
    for (let i = 0; i < ringCount; i++) {
        const a = (i / ringCount) * Math.PI * 2;
        glazePath.push([Math.cos(a) * L.rMajor, L.donutCenterY + Math.sin(a) * L.rMajor, 0.032 * S]);
    }
    const glazeStations = [];
    for (let k = 0; k <= 8; k++) {
        const t = k / 8;
        const wave = 1.0 + Math.sin(t * Math.PI * 10) * 0.038;
        glazeStations.push({
            t,
            profile: glazeProfilePts,
            scaleX: L.rTube * 0.985 * wave,
            scaleY: L.rTube * 1.065 * wave
        });
    }
    const glazeGeo = makeLoftSurface(glazePath, glazeStations, {
        tubularSeg: 32, radialSeg: 14, closed: true, normalHint: [0, 0, 1]
    });
    const glazeMesh = markNamedPart(makeMesh('donut_frosting_glaze', glazeGeo, matGlaze));
    animGroup.add(glazeMesh);

    // Rear glaze wrap cap so back_34 looks equally luscious
    const rearGlazePath = [];
    for (let i = 0; i < ringCount; i++) {
        const a = (i / ringCount) * Math.PI * 2;
        rearGlazePath.push([Math.cos(a) * L.rMajor, L.donutCenterY + Math.sin(a) * L.rMajor, -0.028 * S]);
    }
    const rearGlazeStations = [];
    for (let k = 0; k <= 6; k++) {
        const t = k / 6;
        rearGlazeStations.push({
            t,
            profile: 'circle',
            scaleX: L.rTube * 0.88,
            scaleY: L.rTube * 1.055 * (1.0 + Math.cos(t * Math.PI * 8) * 0.025)
        });
    }
    const rearGlazeMesh = makeMesh('donut_glaze_rear_collar', makeLoftSurface(rearGlazePath, rearGlazeStations, {
        tubularSeg: 28, radialSeg: 12, closed: true, normalHint: [0, 0, -1]
    }), matGlaze);
    animGroup.add(rearGlazeMesh);

    // 5. Sculpted Frosting Drips (Front, Outer Rim, Inner Hole & Back)
    const dripGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0.04 * S],
        [0.115 * S, 0.14 * S],
        [0.088 * S, 0.30 * S],
        [0.105 * S, 0.44 * S],
        [0, 0.48 * S]
    ], 10);
    const dripConfigs = [
        { ang: 0.25, zSide: 1, rOff: 0.96, lenScale: 1.15 },
        { ang: 0.88, zSide: 1, rOff: 0.98, lenScale: 1.35 },
        { ang: 1.52, zSide: 1, rOff: 0.95, lenScale: 1.05 },
        { ang: 2.20, zSide: 1, rOff: 0.98, lenScale: 1.28 },
        { ang: 2.86, zSide: 1, rOff: 0.96, lenScale: 1.10 },
        { ang: 3.68, zSide: 1, rOff: 0.95, lenScale: 0.95 },
        { ang: 5.75, zSide: 1, rOff: 0.96, lenScale: 1.05 },
        { ang: 1.20, zSide: 1, rOff: -0.82, lenScale: 1.12 },
        { ang: 1.95, zSide: 1, rOff: -0.84, lenScale: 1.22 },
        { ang: 0.55, zSide: -1, rOff: 0.96, lenScale: 1.10 },
        { ang: 1.55, zSide: -1, rOff: 0.95, lenScale: 1.25 },
        { ang: 2.55, zSide: -1, rOff: 0.96, lenScale: 1.05 }
    ];
    dripConfigs.forEach((cfg, idx) => {
        const dMesh = makeMesh(`glaze_drip_${idx + 1}`, dripGeo, matGlaze);
        const rPos = L.rMajor + cfg.rOff * L.rTube * 0.72;
        const dx = Math.cos(cfg.ang) * rPos;
        const dy = L.donutCenterY + Math.sin(cfg.ang) * rPos - 0.16 * S * cfg.lenScale;
        const dz = cfg.zSide * (L.rTube * 0.76);
        dMesh.position.set(dx, dy, dz);
        dMesh.scale.set(1.0, cfg.lenScale, 0.85);
        dMesh.rotation.z = (rand() - 0.5) * 0.12;
        animGroup.add(dMesh);
    });
    dripGeo.dispose();

    // 6. Chunky Vinyl Sprinkles across Front, Top Crest & Upper Back
    const sprinkleGeo = makeRoundedBox(0.22 * S, 0.072 * S, 0.072 * S, 0.028 * S, 1, 2.6);
    const sprinkleMats = [matSprinkleA, matSprinkleB, matCream, matGlow];
    for (let i = 0; i < 18; i++) {
        const isBack = i >= 12;
        const ang = isBack
            ? (0.35 + ((i - 12) / 5) * 2.45)
            : ((i / 12) * Math.PI * 2 + 0.18);
        const radialBias = ((i % 3) - 1) * 0.34;
        const rPos = L.rMajor + radialBias * L.rTube;
        const zDir = isBack ? -1 : 1;
        const zSurf = Math.sqrt(Math.max(0.15, 1 - radialBias * radialBias)) * L.rTube * 0.96;
        const sMat = sprinkleMats[i % 4 === 3 && i < 12 ? 3 : i % 3];
        const sp = makeMesh(`donut_sprinkle_${i + 1}`, sprinkleGeo, sMat);
        sp.position.set(
            Math.cos(ang) * rPos,
            L.donutCenterY + Math.sin(ang) * rPos,
            zDir * (zSurf + 0.015 * S)
        );
        sp.rotation.set(
            (rand() - 0.5) * 0.25,
            (rand() - 0.5) * 0.25,
            ang + 0.65 + (i % 3) * 0.72
        );
        animGroup.add(sp);
    }
    sprinkleGeo.dispose();

    // 7. Hero Asymmetric Whipped-Cream Rosette & Glossy Cherry Topper
    const topAng = Math.PI * 0.43;
    const topX = Math.cos(topAng) * (L.rMajor + L.rTube * 0.82);
    const topY = L.donutCenterY + Math.sin(topAng) * (L.rMajor + L.rTube * 0.82);
    const rosetteGeo = makeLatheProfile([
        [0, 0],
        [0.34 * S, 0.02 * S],
        [0.36 * S, 0.10 * S],
        [0.28 * S, 0.16 * S],
        [0.24 * S, 0.24 * S],
        [0.14 * S, 0.30 * S],
        [0, 0.34 * S]
    ], 14);
    const rosette = markNamedPart(makeMesh('donut_topper_rosette', rosetteGeo, matCream));
    rosette.position.set(topX, topY - 0.04 * S, 0.04 * S);
    rosette.rotation.z = -0.20;
    animGroup.add(rosette);

    const cherryGeo = makeSmoothBlob(L.rCherry, { wSeg: 14, hSeg: 12, amp: 0.04, scaleX: 1.06, scaleY: 0.94, scaleZ: 1.06, seed: 7 });
    const cherry = markNamedPart(makeMesh('donut_topper_cherry', cherryGeo, matCherry));
    cherry.position.set(topX + 0.04 * S, topY + 0.34 * S, 0.04 * S);
    animGroup.add(cherry);

    const stemPts = [
        [topX + 0.04 * S, topY + 0.48 * S, 0.04 * S],
        [topX + 0.12 * S, topY + 0.72 * S, 0.06 * S],
        [topX + 0.28 * S, topY + 0.86 * S, 0.04 * S]
    ];
    const stemMesh = makeMesh('donut_cherry_stem', makeTaperedTube(stemPts, [0.026 * S, 0.018 * S, 0.028 * S], 12, 8), matStem);
    animGroup.add(stemMesh);

    // 8. Plinth Gumdrop Corner Bollards (Clamped Inside Plinth Radius)
    const gumdropGeo = makeLatheProfile([
        [0, 0],
        [0.19 * S, 0],
        [0.18 * S, 0.12 * S],
        [0.13 * S, 0.24 * S],
        [0.06 * S, 0.30 * S],
        [0, 0.32 * S]
    ], 12);
    const gumMats = [matSprinkleA, matSprinkleB, matGlaze, matSprinkleA];
    const gumAngles = [0.62, 2.52, 3.85, 5.58];
    gumAngles.forEach((ga, gi) => {
        const gMesh = makeMesh(`plinth_gumdrop_${gi + 1}`, gumdropGeo, gumMats[gi % gumMats.length]);
        const rGum = L.rPlinth * 0.78;
        gMesh.position.set(Math.cos(ga) * rGum, L.plinthH - 0.025 * S, Math.sin(ga) * rGum);
        animGroup.add(gMesh);
    });
    gumdropGeo.dispose();

    // 9. Rear Brass Bakery Seal Medallion (Back-3/4 Polish + Circular Canvas Decal)
    const sealGeo = makeLatheProfile([
        [0, 0],
        [0.34 * S, 0],
        [0.34 * S, 0.06 * S],
        [0.30 * S, 0.08 * S],
        [0, 0.08 * S]
    ], 18);
    const rearSeal = markNamedPart(makeMesh('donut_rear_bakery_seal', sealGeo, matBrass));
    rearSeal.position.set(0, L.plinthH + L.pedestalH * 0.56, -(L.rPedestal * 0.86));
    rearSeal.rotation.x = -Math.PI * 0.5;
    animGroup.add(rearSeal);

    const sealDecalMat = makeCanvasDecal('mat_donut_seal_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3B2314';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#F2C14E';
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.glaze;
        ctx2d.lineWidth = 24;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.22, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SWEET CO.', w * 0.5, h * 0.80, w * 0.72);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.16 });
    mountSurfaceDecal('donut_rear_seal_art', rearSeal, sealDecalMat, [0.54 * S, 0.54 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 10. Hero Asymmetric Lollipop, Candy-Cane Signpost & Fairy-Light Garland
    if (hasLollipopAndSign) {
        // Giant Swirl Lollipop on +X flank (clamped strictly inside plinth)
        const lolliX = Math.min(L.rPlinth * 0.72, L.rMajor + L.rTube * 0.35);
        const lolliZ = L.rPlinth * 0.26;
        const lolliStickH = 1.38 * S;
        const stickGeo = makeLatheProfile([
            [0, L.plinthH - 0.03 * S],
            [L.rStick, L.plinthH - 0.03 * S],
            [L.rStick * 0.92, L.plinthH + lolliStickH],
            [0, L.plinthH + lolliStickH]
        ], 10);
        const lolliStick = markNamedPart(makeMesh('lollipop_stick', stickGeo, matCream));
        lolliStick.position.set(lolliX, 0, lolliZ);
        animGroup.add(lolliStick);

        const lolliDiscGeo = makeLatheProfile([
            [0, -0.09 * S],
            [L.rLollipop * 0.88, -0.09 * S],
            [L.rLollipop, -0.04 * S],
            [L.rLollipop, 0.04 * S],
            [L.rLollipop * 0.88, 0.09 * S],
            [0, 0.09 * S]
        ], 20);
        const lolliDisc = markNamedPart(makeMesh('lollipop_disc', lolliDiscGeo, matCream));
        lolliDisc.position.set(lolliX, L.plinthH + lolliStickH + L.rLollipop * 0.82, lolliZ);
        lolliDisc.rotation.set(Math.PI * 0.5, 0, -0.18);
        animGroup.add(lolliDisc);

        const swirlMat = makeCanvasDecal('mat_lollipop_swirl', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.glaze;
            ctx2d.lineWidth = 34;
            ctx2d.lineCap = 'round';
            ctx2d.beginPath();
            const cx = w * 0.5, cy = h * 0.5;
            for (let t = 0; t <= 90; t++) {
                const a = t * 0.26;
                const r = (t / 90) * (w * 0.44);
                const px = cx + Math.cos(a) * r;
                const py = cy + Math.sin(a) * r;
                if (t === 0) ctx2d.moveTo(px, py);
                else ctx2d.lineTo(px, py);
            }
            ctx2d.stroke();
        }, { width: 512, height: 512, clipCircle: true, roughness: 0.20, metalness: 0.04 });
        mountSurfaceDecal('lollipop_swirl_front', lolliDisc, swirlMat, [L.rLollipop * 1.66, L.rLollipop * 1.66], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });
        mountSurfaceDecal('lollipop_swirl_back', lolliDisc, swirlMat, [L.rLollipop * 1.66, L.rLollipop * 1.66], {
            face: '-y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });

        // Candy-Cane Bakery Signpost on -X flank (clamped strictly inside plinth)
        const signX = -Math.min(L.rPlinth * 0.72, L.rMajor + L.rTube * 0.35);
        const signZ = L.rPlinth * 0.32;
        const canePts = [
            [signX, L.plinthH - 0.03 * S, signZ],
            [signX, L.plinthH + 1.15 * S, signZ],
            [signX, L.plinthH + 1.72 * S, signZ],
            [signX + 0.22 * S, L.plinthH + 1.92 * S, signZ],
            [signX + 0.52 * S, L.plinthH + 1.88 * S, signZ],
            [signX + 0.62 * S, L.plinthH + 1.74 * S, signZ]
        ];
        const caneMesh = markNamedPart(makeMesh('candy_cane_signpost', makeTaperedTube(canePts, 0.062 * S, 20, 10), matCandyStripe));
        animGroup.add(caneMesh);

        const signBoard = markNamedPart(makeMesh('bakery_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.44 * S, 0.09 * S, 0.028 * S, 2, 2.5)), matWafer));
        signBoard.position.set(signX + 0.36 * S, L.plinthH + 1.44 * S, signZ);
        animGroup.add(signBoard);

        for (const dx of [-0.20 * S, 0.20 * S]) {
            makeStrutBetween(
                `sign_chain_${dx > 0 ? 'l' : 'r'}`,
                [signX + 0.36 * S + dx, L.plinthH + 1.86 * S, signZ],
                [signX + 0.36 * S + dx, L.plinthH + 1.64 * S, signZ],
                0.015 * S, matBrass, { parent: animGroup, embed: 0.02 * S }
            );
        }

        const signDecalMat = makeCanvasDecal('mat_bakery_sign_face', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.glaze;
            ctx2d.lineWidth = 22;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = '#5A3324';
            ctx2d.font = 'bold 110px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('DONUT', w * 0.5, h * 0.44, w * 0.80);
            ctx2d.fillStyle = pal.glaze;
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.fillText('FRESH GLAZE', w * 0.5, h * 0.74, w * 0.78);
        }, { width: 512, height: 320, roughness: 0.36, metalness: 0.04 });
        mountSurfaceDecal('bakery_sign_front_art', signBoard, signDecalMat, [0.64 * S, 0.36 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
        });

        // Festive Fairy-Light Garland Draped Along Front Upper Rim
        const garlandPts = [];
        const bulbCount = 6;
        for (let b = 0; b <= 10; b++) {
            const u = b / 10;
            const ga = 0.22 * Math.PI + u * 0.56 * Math.PI;
            const sag = Math.sin(u * Math.PI) * 0.14 * S;
            garlandPts.push([
                Math.cos(ga) * (L.rMajor + L.rTube * 0.55),
                L.donutCenterY + Math.sin(ga) * (L.rMajor + L.rTube * 0.55) - sag,
                L.rTube * 0.92
            ]);
        }
        const garlandWire = makeMesh('fairy_garland_wire', makeTaperedTube(garlandPts, 0.018 * S, 18, 6), matBrass);
        animGroup.add(garlandWire);

        const bulbGeo = makeLatheProfile([
            [0, -L.rBulb],
            [L.rBulb * 0.85, -L.rBulb * 0.55],
            [L.rBulb, 0.0],
            [L.rBulb * 0.62, L.rBulb * 0.72],
            [0, L.rBulb * 0.95]
        ], 10);
        for (let b = 0; b < bulbCount; b++) {
            const idx = 1 + Math.round((b / (bulbCount - 1)) * 8);
            const gp = garlandPts[idx];
            const bulb = makeMesh(`fairy_light_bulb_${b + 1}`, bulbGeo, matGlow, false);
            bulb.position.set(gp[0], gp[1] - L.rBulb * 0.75, gp[2] + 0.01 * S);
            animGroup.add(bulb);
        }
        bulbGeo.dispose();
    }

    // 11. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.92], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.donutCenterY + L.rMajor + L.rTube + 0.06 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('center_hole_fx', animGroup, [0, L.donutCenterY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(plinthMesh, { name: 'col_donut_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([doughMesh, glazeMesh, pedestalMesh], { name: 'col_donut_body', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}